# 更新日志 / Change Log

MD View 的所有重要变更都会记录在此文件中。

All notable changes to MD View are documented in this file.

## [Unreleased]

### 中文

- 暂无。

### English

- No unreleased changes.

## [0.0.10] - 2026-07-20

### 中文

- 优化发布包体积，排除依赖中的示例、测试、文档、源码映射和未使用的备用构建文件。
- 将 VSIX 压缩包从约 23.65 MB 减少到约 8.68 MB，解压后的扩展内容从约 67 MB 减少到约 24 MB。

### English

- Reduced the published package size by excluding dependency examples, tests, docs, source maps, and unused alternate build artifacts.
- Reduced the VSIX from about 23.65 MB to about 8.68 MB, and the unpacked extension from about 67 MB to about 24 MB.

## [0.0.9] - 2026-07-20

### 中文

- 修复输入 Markdown 时预览区刷新产生的滚动事件会反向带动编辑区滚动的问题。
- 优化双向滚动同步的主控侧判断：鼠标或焦点在哪一侧，就以该侧为基准同步另一侧。
- 开启滚动同步时，编辑区输入过程不会再被预览区滚动强制影响。

### English

- Fixed preview refresh scroll events incorrectly driving the editor while typing Markdown.
- Improved bidirectional scroll sync source detection: the side under the pointer or focus now drives the other side.
- When scroll sync is enabled, editor typing is no longer forced to move by preview-side scrolling.

## [0.0.8]

### 中文

- 新增 Mermaid 图表预览，使用 ELK 布局，并支持图表与源码切换。
- Mermaid 图表支持弹窗放大、滚轮缩放、拖动画布和重置视图。
- Mermaid 图表及源码展示跟随 VS Code / Cursor 的明暗主题。
- 优化内嵌 Mermaid 图表尺寸：小型图表不再被强制放大，并限制预览最大高度。
- 修复复用预览面板并切换不同目录的 Markdown 文件后，本地图片无法显示的问题。

### English

- Added Mermaid diagram preview with ELK layout and diagram/source switching.
- Added an enlarged Mermaid viewer with wheel zoom, drag-to-pan, and reset controls.
- Mermaid diagrams and source code now follow the VS Code / Cursor light or dark theme.
- Improved inline Mermaid sizing so small diagrams are not enlarged, with a maximum preview height.
- Fixed local images failing to load after reusing the preview panel for Markdown files in different directories.

## [0.0.7]

### 中文

- 支持从本机选择图片插入：可使用“MD View: 插入图片”命令或预览工具栏中的“插入图片”。
- 所选图片会复制到文档同级的 `images` 目录并插入 Markdown 引用。
- 已位于该文档 `images` 目录及其子目录中的图片只插入引用，不重复复制。
- 支持一次选择多张图片，并按选择顺序逐行插入。

### English

- Added local image insertion from the “MD View: Insert Image” command and preview toolbar.
- Selected images are copied into the document's sibling `images` directory and inserted as Markdown references.
- Images already under the document's `images` directory are referenced without being copied again.
- Added multi-image selection and insertion in selection order, one image per line.

## [0.0.6]

### 中文

- 优化编辑区与预览区的双向滚动同步，减少跟随定位时的抖动。

### English

- Improved bidirectional scroll synchronization between the editor and preview to reduce positioning jitter.
