// mermaid-closure.js — 维护 mermaid 打包白名单与 .js 入口（media/mermaid-entry.js）。
// 背景：VS Code 1.70 的 webview 对 .mjs 返回 application/unknown，模块脚本无法执行，
// 因此 webview 不直接加载 dist/mermaid.esm.min.mjs，而是通过 media/mermaid-entry.js 转发默认导出。
// 升级 mermaid 后运行：node scripts/mermaid-closure.js，按输出同步两处：
//   1) media/mermaid-entry.js 的转发语句；2) .vscodeignore 中 node_modules/mermaid/dist/* 的放行列表。
const fs = require('fs');
const path = require('path');

const DIST = path.join(__dirname, '..', 'node_modules', 'mermaid', 'dist');
const ENTRY_MJS = path.join(DIST, 'mermaid.esm.min.mjs');

// 1) 解析官方 .mjs 入口：import { <binding> as f } from "./<chunk>.js"; export { f as default };
const entryCode = fs.readFileSync(ENTRY_MJS, 'utf8');
const entryMatch = entryCode.match(/import\s*\{\s*([A-Za-z0-9_$]+)\s+as\s+[A-Za-z0-9_$]+\s*\}\s*from\s*["']\.\/([A-Za-z0-9_.\-]+\.js)["']/);
if (!entryMatch) {
    console.error('无法解析 ' + ENTRY_MJS + ' 的入口结构，请人工确认 media/mermaid-entry.js 的转发语句');
    process.exit(1);
}
const binding = entryMatch[1];
const mainChunk = entryMatch[2];

// 2) 从主 chunk 出发递归计算 import 闭包
const needed = new Set();
function visit(file) {
    if (needed.has(file)) return;
    const full = path.join(DIST, file);
    if (!fs.existsSync(full)) return;
    needed.add(file);
    const code = fs.readFileSync(full, 'utf8');
    const re = /["']\.\/([A-Za-z0-9_.\-]+\.js)["']/g;
    let match;
    while ((match = re.exec(code)) !== null) {
        visit(match[1]);
    }
}
visit(mainChunk);

const neededFiles = Array.from(needed).sort();
const kb = file => (fs.statSync(path.join(DIST, file)).size / 1024).toFixed(0);
const totalKb = neededFiles.reduce((sum, file) => sum + Number(kb(file)), 0);

console.log('=== media/mermaid-entry.js 应为： ===');
console.log('export { ' + binding + ' as default } from "../node_modules/mermaid/dist/' + mainChunk + '";');
console.log('');
console.log('=== .vscodeignore 放行列表（' + neededFiles.length + ' 个，' + totalKb + ' KB） ===');
console.log(neededFiles.map(file => '!node_modules/mermaid/dist/' + file).join('\n'));
