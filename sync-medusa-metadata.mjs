#!/usr/bin/env node
/**
 * 批量将 medusa-pdp-template.json 中的商品详情 metadata 同步到 Medusa v2 后台。
 *
 * 用法：
 *   MEDUSA_ADMIN_TOKEN="你的Secret_API_Key或JWT" node sync-medusa-metadata.mjs
 *
 * 可选环境变量：
 *   MEDUSA_URL (默认 https://api.ritulite.com)
 *   TEMPLATE_FILE (默认 ./medusa-pdp-template.json)
 */

import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const MEDUSA_URL = (process.env.MEDUSA_URL || "https://api.ritulite.com").replace(/\/$/, "");
const TOKEN = process.env.MEDUSA_ADMIN_TOKEN || "";
const TEMPLATE_PATH = resolve(process.env.TEMPLATE_FILE || "./medusa-pdp-template.json");

if (!TOKEN) {
  console.error("请先设置 MEDUSA_ADMIN_TOKEN（Medusa Admin → Settings → Secret API Keys 创建）");
  process.exit(1);
}

const templateMap = JSON.parse(readFileSync(TEMPLATE_PATH, "utf-8"));
const authHeader = TOKEN.startsWith("sk_")
  ? `Basic ${TOKEN}`
  : `Bearer ${TOKEN}`;

const headers = {
  "Content-Type": "application/json",
  Authorization: authHeader,
};

async function run() {
  for (const [handle, metadata] of Object.entries(templateMap)) {
    const listRes = await fetch(
      `${MEDUSA_URL}/admin/products?handle=${encodeURIComponent(handle)}`,
      { headers }
    );
    if (!listRes.ok) {
      console.error(`[${handle}] 查询失败: ${listRes.status} ${await listRes.text()}`);
      continue;
    }

    const { products } = await listRes.json();
    const product = products?.[0];
    if (!product) {
      console.warn(`[${handle}] 未在 Medusa 后台找到该 handle 的产品，跳过。`);
      continue;
    }

    const mergedMetadata = {
      ...(product.metadata || {}),
      ...metadata,
    };

    const updateRes = await fetch(`${MEDUSA_URL}/admin/products/${product.id}`, {
      method: "POST",
      headers,
      body: JSON.stringify({ metadata: mergedMetadata }),
    });

    if (!updateRes.ok) {
      console.error(`[${handle}] 更新失败: ${updateRes.status} ${await updateRes.text()}`);
    } else {
      console.log(`[${handle}] 已成功同步 ${Object.keys(metadata).length} 个详情字段到 ${product.id}`);
    }
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
