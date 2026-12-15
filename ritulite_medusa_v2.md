# Ritulite 独立站前端开发与 Medusa v2 后端对接规范文档

> **文档用途**：本交接文档用于指导前端开发工程师 / AI 基于已确认的设计稿（`ritulite-redesign-v2.html`、`ritulite-shop.html`、`ritulite-pdp.html`）搭建 Next.js 生产级前端工程，并无缝对接已部署上线的 **Medusa v2** 无头电商后端 (`https://api.ritulite.com`)。

---

## 1. 项目概览与品牌定位

* **品牌名称**：Ritulite（Slogan: *Daily Rituals, Made Lighter*）
* **目标市场**：美国 DTC 健康与功能性饮品市场（US DTC Wellness & Functional Coffee）
* **核心产品矩阵（16 个基础产品 / 37 个 SKU 变体）**：
  1. **功能性蘑菇咖啡（4 款，每款含 `Medium Roast` / `Dark Roast` 两种烘焙度变体）**：
     * Daily Edge Coffee、Forge Performance Coffee、Reishi Calm Coffee、Maca Power Coffee
  2. **超食物粉（7 款，每款含 `Original` 原味 与 `Freeze-Dried Fruit` 零添加糖冻干水果风味变体）**：
     * Forest Guard（Green Apple）、Cleanse Core（Mango）、Energy Pulse（Blood Orange）、Feminine Glow（Raspberry）、Golden Shield（Pineapple）、Calm Rose（Strawberry）、Deep Rest（Blueberry）
  3. **周边与冲泡器具（5 款）**：
     * Vintage Washed Dad Cap、Everyday Ritual Canvas Totes（2 色）、Walnut & Brushed Steel Scoops（4ml / 8ml / 25ml / Trio）、Organic Coconut Bowl & Spoon Set、40oz Insulated Ritual Tumbler（7 色）
* **核心营销与转化机制**：
  * **Entry Spin-to-Win 转盘弹窗**：留邮箱抽奖（10% OFF / 15% OFF / 满 $35 赠胡桃木勺 / 满 $50 赠棒球帽 / 满 $100 赠托特包 / 满 $135 赠 40oz 保温杯）。
  * **1-Minute Quick Quiz 测验**：5 道生活方式选择题，根据作答标签推荐 AM/PM 组合套装并生成专属折扣码。
  * **Subscribe & Save 20% 订阅机制**：支持月付 8 折订阅（首单自动赠 25ml 胡桃木勺）与单次购买（One-Time Purchase）切换。
  * **免邮阶梯**：美国境内满 `$50` 免运费（购物车侧边栏需带动态进度条）。

---

## 2. 后端生产环境与服务器架构信息

后端已部署在 **RackNerd 美西洛杉矶（Los Angeles DC03）VPS**（3 vCPU / 4GB RAM / 60GB SSD），并通过 Cloudflare 代理与 Nginx 反向代理开启 HTTPS：

* **后端架构**：Medusa v2（Turborepo Monorepo 结构，后端源码位于 `/opt/medusa/backend/apps/backend`，构建产物运行于 `.medusa/server`）
* **数据库与缓存**：Docker 容器化运行 `PostgreSQL 16` + `Redis 7`（单机共享进程模式 `MEDUSA_WORKER_MODE=shared`）
* **进程守护**：PM2 (`medusa-api`) 监听本地 `127.0.0.1:9000`，由 Nginx 反代至 443 端口
* **生产环境 API Base URL**：`https://api.ritulite.com`
* **后台管理地址**：`https://api.ritulite.com/app`
* **Publishable API Key（前端请求公钥）**：
  `pk_3c207811d8100224f991dd1c98910b57d1d86fe5899bab22bd63b242ec122f5a`
* **当前后端跨域白名单（`STORE_CORS` / `AUTH_CORS`）**：
  已放行 `http://localhost:3000` 和 `https://api.ritulite.com`。（*注：前端上线部署到 Cloudflare Pages 绑定正式域名 `https://www.ritulite.com` 后，需在服务器 `.env` 中补充该域名并重启 PM2*）
* **后端当前数据状态**：
  目前数据库内为初始化预置的测试商品数据（Medusa Sweatshirt / T-Shirt / Sweatpants），前端开发阶段可直接联调接口；正式上线前运营人员会在后台替换为 Ritulite 真实 37 个 SKU 并接入 Cloudflare R2 对象存储。

---

## 3. 前端技术栈与环境变量规范

* **推荐框架**：Next.js 14/15（App Router + TypeScript）
* **部署目标**：Cloudflare Pages（或 Vercel）
* **官方 SDK**：`@medusajs/js-sdk`（强烈推荐使用官方 SDK 替代手写零散 `fetch`，自带类型定义与鉴权封装）

### 环境变量配置（`.env.local`）
```env
NEXT_PUBLIC_MEDUSA_BACKEND_URL=https://api.ritulite.com
NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY=pk_3c207811d8100224f991dd1c98910b57d1d86fe5899bab22bd63b242ec122f5a
```

### SDK 初始化单例 (`src/lib/medusa.ts`)
```ts
import Medusa from "@medusajs/js-sdk"

export const sdk = new Medusa({
  baseUrl: process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL || "https://api.ritulite.com",
  debug: process.env.NODE_ENV === "development",
  publishableKey: process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY,
})
```

---

## 4. Medusa v2 核心接口对接规范（必读注意事项）

> ⚠️ **Medusa v2 重要差异提醒**：与 Medusa v1 不同，Medusa v2 的所有 `/store/*` 请求头**必须**携带 `x-publishable-api-key`（使用上述 SDK 会自动注入）；此外，商品价格不会默认返回，**必须**在查询商品时传入 `region_id` 以及 `fields=*variants.calculated_price` 参数！

### 4.1 获取销售地区（Region）与动态价格
在应用初始化或服务端获取商品前，先获取 US 地区的 `region_id`：
1. **获取 Region ID**：
   ```ts
   const { regions } = await sdk.store.region.list()
   // 选取默认 US Region，例如 regions[0].id
   ```
2. **获取商品列表与实时计算价格**：
   ```ts
   const { products } = await sdk.store.product.list({
     region_id: regionId,
     fields: "*variants.calculated_price,+variants.inventory_quantity",
   })
   ```
   * **价格取值路径**：`variant.calculated_price.calculated_amount`（注意 Medusa v2 默认返回美元实际面额，如 `38` 代表 `$38.00`，无需除以 100）。
   * **订阅价格计算**：若后端暂未安装独立订阅模块，前端可先按 `calculated_amount * 0.8` 展示 Subscribe & Save 20% 价格，或通过 Line Item `metadata: { subscription: true, interval: "30d" }` 传入购物车标记。

### 4.2 购物车（Cart）全链路状态管理
将 `cart_id` 持久化存储在浏览器的 `localStorage`（例如 `ritulite_cart_id`）中，实现全局滑动购物袋抽屉与页面刷新状态保留：

1. **创建购物车**：
   ```ts
   const { cart } = await sdk.store.cart.create({
     region_id: regionId,
   })
   localStorage.setItem("ritulite_cart_id", cart.id)
   ```
2. **加入购物车（Add to Bag）**：
   ```ts
   const { cart } = await sdk.store.cart.createLineItem(cartId, {
     variant_id: selectedVariant.id,
     quantity: qty,
     metadata: {
       purchase_type: isSubscription ? "subscribe_save_20" : "one_time",
     },
   })
   ```
3. **修改商品数量 / 删除商品**：
   ```ts
   // 更新数量
   await sdk.store.cart.updateLineItem(cartId, lineItemId, { quantity: newQty })
   // 删除条目
   await sdk.store.cart.deleteLineItem(cartId, lineItemId)
   ```
4. **应用折扣码（转盘或测验生成的 Promo Code）**：
   ```ts
   await sdk.store.cart.addPromotions(cartId, {
     promo_codes: ["RITUAL10"], // 或 QUIZ10 / SCOOP35 等
   })
   ```
5. **结账流程（Checkout）**：
   * 更新收货地址与邮箱：`sdk.store.cart.update(cartId, { email, shipping_address, billing_address })`
   * 获取并选择物流方式：`sdk.store.fulfillment.listCartOptions({ cart_id: cartId })` -> `sdk.store.cart.addShippingMethod(cartId, { option_id })`
   * 初始化支付会话：`sdk.store.payment.initiatePaymentSession(cart, { provider_id: "pp_system_default" })`（后续后台接入 Stripe 后替换为 `pp_stripe_stripe`）
   * 完成下单生成订单：`sdk.store.cart.complete(cartId)`（成功后清空本地 `ritulite_cart_id` 并跳转订单确认页）。

---

## 5. 前端 UI 设计规范与已定稿静态模板映射

项目已完成高保真静态 HTML/CSS/JS 交互原型的视觉定稿，前端开发须严格继承其 **Design Tokens**、动效曲线与响应式结构：

### 5.1 Design Tokens（色彩与字体体系）
* **字体组合**（通过 `next/font/google` 引入）：
  * 展示标题字体：`Cormorant Garamond`（字重 500/600/700，支持斜体强调词）
  * 正文与 UI 交互字体：`Plus Jakarta Sans`（字重 400/500/600/700）
* **核心色板**：
  * `--forest`: `#243E31`（主品牌深森林绿） / `--forest-deep`: `#182B22`
  * `--terracotta`: `#C47341`（主转化强调赤陶棕） / `--terracotta-deep`: `#A65828`
  * `--teal`: `#276670`（辅助冷调蓝绿）
  * `--cream`: `#FAF7F2`（全站主背景奶油米白）
  * `--sand`: `#F1ECE3`（次级卡片与分区底色）
  * `--charcoal`: `#1A1918`（主文字炭黑） / `--muted`: `#5F5B53`（次级说明灰）
* **动效曲线**：`cubic-bezier(0.16, 1, 0.3, 1)`（指数级平滑缓动）与 `cubic-bezier(0.34, 1.56, 0.64, 1)`（微弹簧反馈）。

### 5.2 三大核心页面模块拆分建议
1. **首页 (`src/app/page.tsx`) — 对应原型 `ritulite-redesign-v2.html`**：
   * 顶部免邮公告条 + 悬浮胶囊式毛玻璃导航栏（`Floating Pill Header`）
   * 左右分栏 Hero + 右侧可切换 3 场景互动产品舞台（`AM Focus` / `Fruity Greens` / `PM Deep Rest`）
   * 无限滚动信任跑马灯（Marquee Strip）
   * 痛点解决方案双轨 Bento 展示区（冻干水果 0 添加糖 vs 原味纯净植物 vs 中烘/深烘定制）
   * 全幅深森林绿 5 题互动测验工作室（`Quiz Studio`）
   * 精选产品货架（桌面端网格 + 移动端原生横向吸附滑动 `scroll-snap-type: x mandatory`）
   * 竞品对比表、套装 Bundles、SEO 博客入口与 FDA 合规声明
2. **全部商品列表页 (`src/app/shop/page.tsx`) — 对应原型 `ritulite-shop.html`**：
   * 集合页头与 `$35 / $50 / $100 / $135` 满赠阶梯展示
   * 桌面端左侧吸顶多维筛选栏（按 Category、Wellness Goal、Flavor/Roast Track 过滤）+ 移动端底部弹出式筛选抽屉（Bottom Filter Sheet）
   * 顶部实时关键词搜索 + 价格升降序排序
3. **产品详情页 (`src/app/products/[handle]/page.tsx`) — 对应原型 `ritulite-pdp.html`**：
   * 左侧吸顶 4 视图媒体画廊（包装主图 / 质地勺具 / 清洁标签 / 冲泡仪式）
   * 右侧转化购买区：变体选择器 + `Subscribe & Save 20%` 与 `One-Time Purchase` 单选切换框 + 数量加减 + 加购按钮
   * 可折叠手风琴（完整活性成分、美式 `Supplement Facts` 营养成分表、冲泡指南、FDA 合规声明）
   * 移动端底部固定加购栏（Sticky Bottom ATC Bar）
4. **全局交互组件 (`src/components/global/`)**：
   * `CartDrawer.tsx`：右侧滑出式购物袋（带 `$50` 动态免邮进度条，实时绑定 Medusa Cart State）。
   * `SpinWheelModal.tsx`：欢迎转盘弹窗（留邮箱触发抽奖，将中奖码写入本地状态并自动应用至购物车）。
   * `MobileDock.tsx`：移动端底部悬浮胶囊快捷坞（适配 `env(safe-area-inset-bottom)`）。

---

## 6. 开发与上线交付检查清单

- [ ] 初始化 Next.js (TypeScript + Tailwind CSS) 项目并配置 `next/font/google` 字体与全局 CSS 变量。
- [ ] 配置 `@medusajs/js-sdk` 并验证从 `https://api.ritulite.com` 成功拉取 Regions 与 Products 列表。
- [ ] 实现全局 `CartContext`（支持 `localStorage` 持久化 `cart_id`、实时增删改查商品、计算 `$50` 免邮进度）。
- [ ] 完整还原首页、Shop 筛选页、PDP 详情页、转盘弹窗与测验逻辑的桌面端与移动端交互。
- [ ] 打包部署至 Cloudflare Pages，绑定 `www.ritulite.com` 后通知后端在 VPS `.env` 的 `STORE_CORS` 中加入正式域名。