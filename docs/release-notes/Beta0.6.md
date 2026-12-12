# IRIXEN Code 0.6.0-beta.1

Beta 0.6 把 Beta 0.5 留下的一条「已知限制」兑现了：渲染层有了真正的 CSP；顺带把扩展诊断接进了编辑器，并清理了文档与仓库里过时的东西。

Beta 0.6 pays off a "known limitation" Beta 0.5 left behind: the renderer now carries a real CSP. Along the way, extension diagnostics reach the editor, and the docs and the repository shed some stale weight.

## 安全 / Security

- **渲染层有了 CSP。** `default-src 'self'`，加 `script-src 'self'`、`object-src 'none'`、`base-uri 'self'`、`form-action 'none'`；Beta 0.5 与 0.5.3 的发行说明里都写着「这一版不做，列进下一版」，这次列到这里为止 / **The renderer has a CSP.** `default-src 'self'` with `script-src 'self'`, `object-src 'none'`, `base-uri 'self'` and `form-action 'none'`; Beta 0.5 and 0.5.3 both deferred this to "the next release", and this is that release
- `style-src` 仍保留 `'unsafe-inline'`：CodeMirror 与 xterm 在运行时注入样式表，把这条去掉等于让编辑器和终端没有样式 / `style-src` still carries `'unsafe-inline'`, because CodeMirror and xterm inject stylesheets at runtime; dropping it would leave the editor and the terminal unstyled
- 为了让 `script-src 'self'` 站得住，原来内联在 `index.html` 里的两段启动脚本搬到了 `/boot-theme.js` 与 `/boot-splash.js`：首帧主题和启动检查表的执行时机不变，但页面里不再有内联脚本 / For `script-src 'self'` to hold, the two boot scripts that lived inline in `index.html` moved to `/boot-theme.js` and `/boot-splash.js`; the first-paint theme and the boot checklist still run at the same moment, but the page no longer carries inline script
- `img-src` 放行 `asset:`、`data:`、`blob:` 与 `https:`：本地图片预览走 asset 协议，粘贴的截图是 data URL，Markdown 里引用的网络图片仍是 https / `img-src` allows `asset:`, `data:`, `blob:` and `https:`: local previews go through the asset protocol, pasted screenshots are data URLs, and images referenced from Markdown are still https
- 开发模式单独有一份更宽的 `devCsp`（允许 `'unsafe-eval'` 与 Vite 的 HMR websocket），否则 `npm run app:dev` 会白屏；这份策略只在开发时生效 / Development gets its own wider `devCsp` (allowing `'unsafe-eval'` and Vite's HMR websocket); without it `npm run app:dev` would come up blank, and it only applies in development
- `.gitignore` 增加仓库根的 `token`：手动放在工作区里的令牌文件不会被 `git add -A` 卷进公开仓库 / `.gitignore` now covers a root-level `token`, so a credential dropped into the workspace by hand cannot be swept into a public repo by `git add -A`

## 扩展 / Extensions

- **扩展诊断进了编辑器。** `languages.createDiagnosticCollection` 以前是个空壳（`set` / `delete` / `clear` 什么都不做，`get` 永远返回 `undefined`），现在是真的集合：写入、删除、清空都会跨进程送到渲染层 / **Extension diagnostics reach the editor.** `languages.createDiagnosticCollection` used to be a shell (`set` / `delete` / `clear` did nothing and `get` always returned `undefined`); it is a real collection now, and every write, delete and clear crosses the process boundary
- 诊断由 CodeMirror 的 lint 画成波浪线，鼠标停上去显示扩展自己给的 message、来源与错误码；扩展在文件打开之前就设好的诊断，会在编辑器打开时补拉一次 / Diagnostics render as CodeMirror lint squiggles, and hovering shows the message, source and code the extension supplied; diagnostics an extension set before the file was opened are pulled once when the editor opens it
- 宿主退出、扩展卸载或重启时，它留下的诊断会被一起清掉，不会在编辑器里留一堆点了没反应的幽灵错误 / When a host exits, an extension is uninstalled or restarted, the diagnostics it left behind are cleared too, so no ghost errors linger in the editor
- 补全、悬停和格式化在 Beta 0.5 之前就已经接通；README 里那张「已注册未驱动」的表格这次改成了实际状态 / Completion, hover and formatting were already wired before Beta 0.5; the "registered, not yet driven" row in the README now states what actually works

## 文档与仓库 / Docs and repository

- **构建产物只有一条来源：云端。** `docs/BUILD.md` 的「产物」章节以前从 `E:/irixen-build/release/...` 开始写，看起来像本地构建才是主线；现在写明发布物永远来自 GitHub Actions，本地 `CARGO_TARGET_DIR` 只是本地构建的中间目录 / **There is one source of artifacts: the cloud.** The Artifacts section of `docs/BUILD.md` used to open with `E:/irixen-build/release/...`, as if local builds were the main path; it now says deliverables always come from GitHub Actions and the local `CARGO_TARGET_DIR` is only a scratch directory
- 产品标签与包版本的关系写清楚了：界面显示 `src-tauri/src/update.rs` 的 `DISPLAY_VERSION`（这一版是 `Beta 0.6`），安装包元数据是合法 semver（`0.6.0-beta.1`），两者本来就不必相同 / The relationship between the product label and the package version is spelled out: the UI shows `DISPLAY_VERSION` from `src-tauri/src/update.rs` (`Beta 0.6` here), the bundle metadata carries a valid semver (`0.6.0-beta.1`), and the two were never meant to be the same string
- 仓库里 12 张过期截图删掉了，README 换成一张当前界面图：那些图早就不被任何文档引用，留着只是让 clone 变慢 / Twelve stale screenshots are gone and the README now shows one current screenshot; nothing referenced those images any more and they only made clones slower

## 已知限制 / Known limitations

- 定义跳转、引用查找、代码操作、文档/工作区符号、CodeLens 仍未实现：provider 注册得上，但没有人去调用它们；扩展详情页的「用到的 API」会把这一档能力标红 / Go-to-definition, references, code actions, document and workspace symbols and CodeLens are still unimplemented: the providers register, but nothing calls them; the extension details page lists that tier in red under "APIs used"
- CSP 的第一版按「先立住 `script-src 'self'`」来定：自定义协议与扩展 webview 的边界靠 `frame-src` 放行，如果某个扩展的内嵌面板在特定机器上起不来，先看控制台被拒的那条指令再决定要不要放宽 / This first CSP is built around making `script-src 'self'` hold: custom-protocol and extension-webview boundaries are allowed through `frame-src`, so if an embedded extension panel fails to start on a particular machine, read the refused directive in the console before loosening anything