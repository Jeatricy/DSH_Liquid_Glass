# 验证记录

## 1.6.5 与 DSH 0.4.0-rc.2

- **版本门槛**：桌面版 `evaluatePluginCompatibility` 接受清单中的八个版本，拒绝 `0.2.2-rc.4`、`0.3.0-alpha.1`、`0.3.0-rc.4`、`0.3.0`、`0.4.0-alpha.1`、`0.4.0-rc.1` 和 `0.4.0`。`0.3.0-rc.4` 至 `0.4.0-rc.2` 升级指南中的请求恢复、工作区环境和定时任务变更不涉及本主题；`settings.general.item` 与 `sidebar.footer.action` 槽位仍然存在。
- **样式与回归**：Node.js 24.22.3 下构建和 40 项测试通过。从安装版 `0.4.0-rc.2` 读取官方注册的 59 张样式表，19 个组件类名和 10 个 DockKit 类名全部解析成功；`settings.general.item`、`sidebar.footer.action` 及 `shell.overlay` 槽位定义核对无误。62 个主题 token 中 61 个在 `0.4.0` 主题样式表中定义；`--dsw-specific-sidebar-nav-item-hover` 在 `0.4.0` 已被宿主移除（Windows 侧栏悬停改用插件已覆盖的 `--dsw-alias-interactive-bg-hover`），保留声明仅用于旧版本。新增的 `sidebar-glass-*` / `sidebar-wash-*` 变量仅作用于 `html[data-platform=darwin]`（macOS），Windows 侧栏底色仍由已覆盖的 `--dsw-specific-sidebar-fill` 控制。
- **离线浏览器**：使用安装版官方样式跑浅色、深色、小屏和减少动效四组场景，全部 `passed: true`、控制台与页面零报错（`--no-artifacts`）。
- **桌面实装**：已通过官方 `dsh plugin add` 安装到本机 `desktop` profile 并在 DSH 0.4.0-rc.2 桌面窗口实测：插件管理器显示 `v1.6.5`、组件绿点「运行中」且开关开启，侧栏左下角水滴入口与圆角面板正常渲染。

## 1.6.4 与 DSH 0.3.0-rc.3

- **版本门槛**：桌面版兼容检查接受清单中的七个版本，拒绝 `0.2.2-rc.4`、`0.3.0-alpha.1`、`0.3.0-rc.4` 和 `0.3.0`。rc.2 升级索引中的聊天预设和电脑操作变更不影响主题。
- **样式与回归**：Node.js 24.22.3 下 40 项测试通过。通过 Electron 44.11.5 读取安装版 SDK 的 58 张样式表，检查 19 个组件类名和 10 个 DockKit 类名。未验证桌面窗口的实际渲染。

## 1.6.3 与 DSH 0.3.0-rc.2

- **版本门槛**：`engines.dsh` 在原有五个精确版本后追加 `0.3.0-rc.2`。用桌面版的 semver（`includePrerelease: true`）确认六项均通过，`0.2.2-rc.2`、`0.2.2-rc.4`、`0.2.3-alpha.4`、`0.3.0-alpha.1`、`0.3.0-rc.3` 和 `0.3.0` 仍被拒绝。rc.1 升级指南只涉及电脑操作功能，不影响主题。
- **样式及入口**：通过 Electron 44.11.5 直接读取桌面版 SDK 注册的 58 张样式表，验证主框架、左右栏、输入区、助手消息和设置面板等 19 个组件类名以及 10 个 DockKit 类名。对照宿主源码确认 `settings.general.item` 和 `sidebar.footer.action` 仍是根级列表槽位，单元测试检查插件向这两个入口注册组件。
- **主题恢复**：用本机客户端包导出的 `ThemeRuntime` 和内存中的测试设置核对全部 62 对明暗 token。撤销玻璃主题后，另一层已有覆盖仍有效；撤销该层后，恢复宿主原始主题。
- **自动检查**：Node.js 24.22.3 下构建及 40 项单元测试通过。增强后的 SDK 样式检查也在 `0.2.1-rc.5`、`0.2.2-rc.1` 和 `0.2.2-rc.3` 通过。`0.2.2-rc.5` 和 `0.3.0-rc.1` 本次只复核版本范围，历史结果见下文。
- **离线浏览器**：rc.2 样式下的浅色、深色、小屏和减少动效四组场景通过，控制台无报错。覆盖输入、键盘切换、禁用与卸载，以及宽屏下的分栏、全屏、收起重开和浮动面板。使用 `--no-artifacts` 不写截图和报告。未在用户配置中安装或启用插件，未实测真实窗口和在线会话。

## 1.6.2 与 DSH 0.3.0-rc.1

- **版本门槛**：在原四个精确版本后追加 `0.3.0-rc.1`。用本机 DSH 的 semver（`includePrerelease: true`）验证五个版本均通过；`0.2.2-rc.2`、`0.2.2-rc.4`、`0.2.3-alpha.4`、`0.3.0-alpha.1`、`0.3.0-rc.2` 和 `0.3.0` 仍被拒绝。
- **渲染器**：新版 `DocumentStyles` 按 `data-plugin` 与 `data-path` 注册样式，例如 `src/client/chat/AssistantMarkdown.module.css`。先前只认 `data-plugin-css`，导致新版布局规则缺失。新实现按包名和文件名索引两种样式，并处理延迟装载、内容替换和移除。
- **主题服务**：使用本机客户端包导出的 `ThemeRuntime` 和测试用设置快照检查了全部 62 对明暗 token。切换外观、撤销自己的覆盖层、保留另一层并最终恢复原值均通过。另有异常回归测试，确认宿主撤销时抛错也不会残留插件样式或存储监听器。
- **控件与槽位**：对照本机迁移指南的动态客户端包、React 19、通用设置分组、主题标准属性及 DOM 包装变更。`settings.general.item` 仍可添加独立设置项，`sidebar.footer.action` 仍可提供入口。开关使用原生按钮，构建产物只从模块表加载 React。
- **自动检查**：Node.js 24.22.3 下构建和 39 项测试通过，包括两份语言资源与预览图的发行清单检查。独立 SDK 样式检查在 `0.2.1-rc.5`、`0.2.2-rc.1`、`0.2.2-rc.3` 和 `0.3.0-rc.1` 通过，覆盖主框架及 10 个 DockKit 类名。
- **验证边界**：本次没有重新安装或启用插件，也未运行离线浏览器场景。真实窗口中的布局、明暗切换、开关键盘操作和停靠面板仍需在启用后复核；`0.2.2-rc.5` 的旧版浏览器结果见下节。

## 1.6.1 与 DSH 0.2.2-rc.5

- 本机 DSH 升级后，插件管理器报告 `incompatible-version`。安装包的 `engines.dsh` 已加入 `0.2.2-rc.5`，并保留已支持的旧版。
- 35 项 Node/jsdom 测试通过。使用桌面版 0.2.2-rc.5 SDK 样式的浅色、深色、小屏和减少动效浏览器场景全部通过，覆盖用户气泡、主题恢复、原生开关样式和右侧停靠布局。

## 1.6.0 与 DSH 0.2.2-rc.3

验证环境：DSH 桌面版 0.2.2-rc.3（nightly `win-x64`，发布日期 2026-11-13），Windows 10，Electron 44.7.0；浏览器回归使用本机 Chrome。本记录描述功能交付时的检查，不代表对所有 DSH 版本和操作系统的兼容承诺。

### 本版修复

- **插件被跳过**：0.2.2-rc.3 的 `dsh-app-boot` 会用 `engines.dsh` 校验插件，不满足时把整条 bundle 记为 `skippedBundles` 并静默跳过。1.5.2 只声明了 `0.2.1-rc.5 || 0.2.2-rc.1`，升级后主题完全不加载。现已加入 `0.2.2-rc.3`。
- **用户气泡失去样式**：0.2.2 起用户消息改由 `@deepseek-ai/dsh-client-ui-primitives` 的 `UserMessageBubble` 渲染，`MessageItem.bubble` 这个 CSS-module 类名不再存在（0.2.2-rc.1 起即如此）。现改为命中该组件透传到 DOM 的 `data-message-bubble` 属性，0.2.1 仍保留原来的类名规则。
- **回归脚本读不到新产物**：官方客户端从 0.2.2 起压缩发布，样式表变成模板字符串（`const css$17=\`...\`;const tagId$17=\`...\`;`），旧正则只匹配 `const css = "..."`，导致用例拿不到任何官方样式。现已同时支持两种写法。
- **发送按钮**：底色与前景改用 `--lg-accent` / `--dsw-alias-label-on-color`，深色模式跟随主题，不再固定浅色蓝。

### 接口核对

- 样式标签仍是 `style[data-plugin-css="@deepseek-ai/dsh-client-ui-<包>/<模块>.module.css"]`，类名仍是 `<hash>_<local>` 形式；`AppFrame` 的 `frame/centerCol/bottomRow/sidebarCol/rightbarCol`、`SidebarRoot` 的 `root/newSession/brandMark`、`ConversationRoot` 的 `root/header/composerSeat`、`InputBar.primary`、`ContextMeter.panel`、`AssistantMarkdown.root`、`stat-dialog.panel`、`SettingsRoot` 的 `panel/nav/active`、`SidebarRight.panel` 均仍可解析。
- `WorkspaceBrowser.fade` 与 `SettingsRoot.content` 在 0.2.2 中已删除；适配表保留这两项，解析不到时自动跳过，0.2.1 仍生效。
- 主题服务 `theme.overrideTokens(source, tokens)` 与 `validateOverrides` 的入参校验未变；62 个 `--dsw-*` 覆盖项中只有 `--dsw-specific-sidebar-nav-item-hover` 在新版不再定义，保留它不影响 0.2.1，也不会报错。
- 槽位 `settings.general.item`、`sidebar.footer.action` 与 `ctx.slots.inject/register` 用法未变；`Switch` 仍由 `@deepseek-ai/dsh-client-ui-primitives` 导出，props 仍是 `checked/label/onChange`。
- 语义属性 `data-composer-card`、`data-composer-dock`、`data-composer-seat`、`data-menu-material`、`data-trigger-menu`、`data-disclosure-header`、`data-sidebar-right-panel`、`data-dockkit-host/empty`、`data-code-preview`、`data-terminal`、`data-changes-review`、`data-code-block-banner`、`data-ds-dark-theme`、`data-windows-titlebar`、`data-sidebar-collapsed` 均仍存在。
- 客户端模块加载器 `window.__ModuleLoader__.load({id, factory})` 的注册契约未变（新版额外支持可选的 `chunk`）。

### 自动检查

- 35 项 Node/jsdom 单元测试通过：偏好校验与迁移、存储拒绝、跨窗口同步、启停与卸载、原生主题与宿主样式保留、样式监听及清理，以及“只命中已解析组件 + 无条件语义钩子”的适配规则。
- 四组浏览器场景以 0.2.2-rc.3 官方样式通过：浅色 1360×900、深色 1360×900、小屏 390×844、减少动效 1100×840，控制台无报错。
- 新增气泡断言：`data-message-bubble` 保持 20px 圆角、品牌渐变与白字。
- 非小屏场景使用 rc.3 DockKit CSS 检查右栏内部宽度、双列分栏、全屏、收起/重开；浮动面板的视口位置与点击行为保持正常。
- 各场景检查输入、Escape、焦点恢复、控件移除、视口无额外溢出，以及禁用与卸载。

可以运行 `pnpm test` 重现单元测试。浏览器回归需要自行准备官方 SDK 参考资源，步骤见 [开发说明](../README.md#开发与验证)。

### 实机与公开材料

`engines.dsh` 的放行条件按 DSH 的判定方式复核（`semver.satisfies(版本, 范围, { includePrerelease: true })`，OR 列表逐项等值匹配）：0.2.1-rc.5、0.2.2-rc.1、0.2.2-rc.3 通过，0.2.2-rc.2 与 0.2.3 之后的版本仍会被拦下，需在确认兼容后再放开。

公开仓库只包含可复现测试和不含个人数据的[离线示例图](images/preview.png)。个人会话截图、机器配置和原始测试报告保留在本地，未包含在仓库中。浏览器测试生成的报告位于 `artifacts` 目录，并由 Git 忽略。

Windows 原生外轮廓和右上三键仍由桌面壳管理。本插件未修改系统窗口区域，也没有创建替代 DSH 服务。
