// mermaid ESM 入口（.js 后缀）。
// 原因：VS Code 1.70 的 webview 对 .mjs 返回 Content-Type: application/unknown，Chromium 拒绝将其作为模块执行；
// .js 则以 application/javascript 提供。本文件与 node_modules/mermaid/dist/mermaid.esm.min.mjs 等价，
// 仅把默认导出转发到主 chunk（b9 为 mermaid 10.9.8 主 chunk 的默认导出名）。
// 升级 mermaid 后请运行 node scripts/mermaid-closure.js，按输出同步本文件与 .vscodeignore。
export { b9 as default } from "../node_modules/mermaid/dist/mermaid-b1704b0f.js";
