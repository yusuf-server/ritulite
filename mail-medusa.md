以下是一份可直接复制发给前端 AI（如 Claude Code / Codex）的**后端邮件系统对接规格说明（Markdown 格式）**。内容已明确列出已完成的后端事件触发机制、前端必须实现的对应路由与表单参数（特别是重置密码页面路由、购物车邮箱绑定与页脚展示文案），避免前后端字段或路径不匹配。

```markdown
# RITULITE 后端邮件通知系统对接文档（Medusa v2 + Resend）

## 1. 架构概览
后端（`https://api.ritulite.com`）已集成 **Resend** 邮件服务与多角色发件路由。所有事务性邮件均由后端事件订阅器（Subscribers）和定时任务（Scheduled Jobs）自动触发，**前端无需直接调用任何第三方发信 SDK**，只需确保标准 Store API 流程传参完整，并提供对应的前端落地页路由即可。

### 发件身份矩阵（已配置完成）
| 业务场景 | 发件人地址 (`from`) | 回复地址 (`replyTo`) | 触发方式 |
| :--- | :--- | :--- | :--- |
| **订单与物流通知** | `RITULITE <orders@ritulite.com>` | `support@ritulite.com` | 后端自动监听 `order.placed` 与 `shipment.created` |
| **账号注册与安全** | `RITULITE <noreply@ritulite.com>` | `support@ritulite.com` | 后端自动监听 `customer.created` 与 `auth.password_reset` |
| **客服人工对接** | `RITULITE Support <support@ritulite.com>` | `support@ritulite.com` | 客服回信入口（前端 Contact Us / 页脚展示） |
| **促销与弃购挽回** | `RITULITE <news@ritulite.com>` | `support@ritulite.com` | 后端定时任务每小时扫描未完成购物车 + 管理后台手动群发 |

---

## 2. 前端需要配合实现的路由与交互逻辑

### A. 忘记密码与重置密码流程（高优先级）
后端在监听到 `auth.password_reset`（且 `actor_type === "customer"`）时，会自动向用户邮箱发送一封重置密码邮件，邮件内的按钮跳转链接格式已固定为：
```text
[https://ritulite.com/reset-password?token=](https://ritulite.com/reset-password?token=){token}&email={email}

```

**前端开发要求：**

1. **触发重置邮件（Forgot Password 页面/弹窗）**：
* 调用 Medusa v2 Store Auth 接口：`POST /auth/customer/emailpass/reset-password`
* 请求体：`{ "identifier": "user@example.com" }`


2. **落地重置页面（必须创建路由 `/reset-password`）**：
* 从 URL Query 中解析 `token` 和 `email`。
* 用户输入新密码提交时，调用 Medusa v2 密码更新接口：`POST /auth/customer/emailpass/update`
* 请求头带上重置令牌：`Authorization: Bearer <token>`
* 请求体：`{ "email": "<email>", "password": "<new_password>" }`



### B. 客户注册与订单通知（无需额外开发发信，注意字段完整性）

1. **新用户注册**：
* 调用标准注册流程创建 Customer 后，后端会自动触发 `customer.created` 发送欢迎信（使用 `customer.first_name` 称呼，未填则回退为 `"Friend"`）。注册表单建议收集 `first_name` 和 `last_name`。


2. **下单确认与发货通知**：
* 订单完成（`order.placed`）与后台创建发货单（`shipment.created`）时，后端自动拉取 `order.email`、`shipping_address.first_name`、`items` 及物流单号 `labels.tracking_number` / `labels.tracking_url` 发信。前端结账流程确保正确写入 `cart.email` 与 `shipping_address` 即可。



### C. 弃购挽回机制（Abandoned Cart）

后端已部署每小时运行一次的定时任务：当某个未结算购物车（`completed_at === null`）包含商品、已绑定邮箱（`cart.email` 非空）且超过 2 小时未更新时，系统会自动通过 `news@ritulite.com` 发送带折扣码 `WELCOME10` 的挽回邮件，并将用户引导至：

```text
[https://ritulite.com/cart](https://ritulite.com/cart)

```

**前端开发要求：**

1. **尽早绑定购物车邮箱**：在结账页（Checkout）用户输入邮箱输入框失焦（`onBlur`）或点击下一步时，立即调用 `POST /store/carts/:id` 更新 `{ "email": inputEmail }`，不要等到最后一步提交订单才传邮箱，否则无法触发弃购挽回。
2. **支持 `/cart` 路由**：确保 `https://ritulite.com/cart` 路由可直接访问（或打开 `/cart` 时自动弹出侧滑购物车抽屉并恢复本地 `cart_id` 状态）。
3. **Promo Code 促销码输入框**：在购物车或结账页提供折扣码输入与兑换功能（调用 `POST /store/carts/:id/promotions`，传入 `{ "promo_codes": ["WELCOME10"] }`），以便用户使用邮件中的 `WELCOME10`、`HOLIDAY20` 等优惠码。

### D. 客服邮箱展示

* 全站页脚（Footer）、Contact 页面及订单帮助区域统一展示官方客服邮箱：`support@ritulite.com`（所有系统邮件的 `Reply-To` 均已指向该地址）。

```

把上面整段发给前端 AI 后，它会直接按照这几个精确的路径（`/reset-password`、`/cart`）、参数格式和 `cart.email` 提前绑定时机去写代码，前后端可以无缝接上。

```