# Motion Library：按 Storyboard 五部分分类（建议）

依据用户提供的 storyboard-template.md，叙事主线为 Hook → Problem → Fix → Payoff → Logo + CTA。文档中的 AI agents 示例只是结构参考，不代表 GoInsight 已有这些功能。网页左侧「分类方式」支持「组件类型 / 视频五阶段」切换。五阶段入口为 /docs/storyboard/hook，保留原分类和组件文件位置；Typography、Transitions、Camera、Effects 和背景另在「共享工具」提供，完整模板独立展示。

建议使用“双维度”：保留 Typography / Numbers / Product Scenes 等技术分类，增加 Storyboard Stage 标签和主用途。一个组件可复用于多个阶段；下列主分类只是默认选型，不是排他归属。内容、运动形式和文案一起决定实际阶段。

## 五个部分

| 部分 | 要回答的问题 | 主用途组件数 | GoInsight 叙事 |
|---|---|---:|---|
| Hook · 吸引注意 | 为什么要继续看？ | 20 | 数据很多，状态却不容易一眼看清。 |
| Problem · 说明问题 | 客户具体卡在哪里？ | 4 | 切页面、对型号、找离线设备，信息分散增加理解负担。 |
| Fix · 展示解决方案 | 产品怎么解决？ | 37 | 统一筛选、终端概览、分布、趋势与离线列表，展示实际查看路径。 |
| Payoff · 展示结果 | 客户最终能更容易做什么？ | 19 | 同屏理解状态、比较分布与趋势，聚焦需要关注的设备；不要虚构节省百分比。 |
| Logo + CTA · 品牌与行动 | 记住谁、下一步做什么？ | 15 | GoInsight 品牌与“查看产品演示”。 |

## Hook · 吸引注意

| 组件 | 原分类 | 可复用阶段 |
|---|---|---|
| [Shader Text Reveal](http://localhost:3000/docs/typography/shader-text-reveal) | Typography | Logo + CTA · 品牌与行动 |
| [Per Character Rise](http://localhost:3000/docs/typography/per-character-rise) | Typography | 按文案可复用 |
| [Bottom-Up Letters](http://localhost:3000/docs/typography/bottom-up-letters) | Typography | 按文案可复用 |
| [Top-Down Letters](http://localhost:3000/docs/typography/top-down-letters) | Typography | 按文案可复用 |
| [Focus Blur Resolve](http://localhost:3000/docs/typography/focus-blur-resolve) | Typography | Fix · 展示解决方案、Logo + CTA · 品牌与行动 |
| [Fog Rise](http://localhost:3000/docs/typography/fog-rise) | Typography | 按文案可复用 |
| [Centered Word Build](http://localhost:3000/docs/typography/centered-word-build) | Typography | Payoff · 展示结果、Logo + CTA · 品牌与行动 |
| [Gradient Scale Cut Text](http://localhost:3000/docs/typography/gradient-scale-cut-text) | Typography | 按文案可复用 |
| [Rush Type](http://localhost:3000/docs/typography/rush-type) | Typography | 按文案可复用 |
| [Kinetic Center Build](http://localhost:3000/docs/typography/kinetic-center-build) | Typography | Payoff · 展示结果、Logo + CTA · 品牌与行动 |
| [Kinetic Warp](http://localhost:3000/docs/typography/kinetic-warp) | Typography | 按文案可复用 |
| [Chromatic Wave](http://localhost:3000/docs/typography/chromatic-wave) | Typography | 按文案可复用 |
| [Gooey Morph](http://localhost:3000/docs/typography/gooey-morph) | Typography | 按文案可复用 |
| [Selection Snap](http://localhost:3000/docs/typography/selection-snap) | Typography | 按文案可复用 |
| [Period Drop](http://localhost:3000/docs/typography/period-drop) | Typography | Logo + CTA · 品牌与行动 |
| [Headline to Line](http://localhost:3000/docs/typography/headline-to-line) | Typography | Fix · 展示解决方案、Logo + CTA · 品牌与行动 |
| [Grid Montage](http://localhost:3000/docs/media/grid-montage) | Media | Fix · 展示解决方案、Payoff · 展示结果 |
| [Shards to Grid](http://localhost:3000/docs/media/shards-to-grid) | Media | Fix · 展示解决方案、Payoff · 展示结果 |
| [Logo Enter](http://localhost:3000/docs/social/logo-enter) | Social | Fix · 展示解决方案、Logo + CTA · 品牌与行动 |
| [And You](http://localhost:3000/docs/typography/and-you) | Typography | Problem · 说明问题、Logo + CTA · 品牌与行动 |

## Problem · 说明问题

| 组件 | 原分类 | 可复用阶段 |
|---|---|---|
| [Word Stream](http://localhost:3000/docs/typography/word-stream) | Typography | Fix · 展示解决方案 |
| [Per-Word Crossfade](http://localhost:3000/docs/typography/per-word-crossfade) | Typography | Fix · 展示解决方案、Payoff · 展示结果 |
| [Line-by-Line Slide](http://localhost:3000/docs/typography/line-by-line-slide) | Typography | Fix · 展示解决方案、Payoff · 展示结果 |
| [Notification Avalanche](http://localhost:3000/docs/product-scenes/notification-avalanche) | Product Scenes | 按文案可复用 |

## Fix · 展示解决方案

| 组件 | 原分类 | 可复用阶段 |
|---|---|---|
| [Caret Swap](http://localhost:3000/docs/typography/caret-swap) | Typography | 按文案可复用 |
| [Typed Split Wipe](http://localhost:3000/docs/typography/typed-split-wipe) | Typography | 按文案可复用 |
| [Strikethrough Replace](http://localhost:3000/docs/typography/strikethrough-replace) | Typography | Problem · 说明问题、Payoff · 展示结果 |
| [Kinetic Morph Text](http://localhost:3000/docs/typography/kinetic-morph-text) | Typography | Hook · 吸引注意、Payoff · 展示结果 |
| [Mask Reveal Up](http://localhost:3000/docs/typography/mask-reveal-up) | Typography | Hook · 吸引注意、Payoff · 展示结果 |
| [Marker Highlight](http://localhost:3000/docs/typography/marker-highlight) | Typography | Problem · 说明问题、Payoff · 展示结果 |
| [Typewriter](http://localhost:3000/docs/typography/typewriter) | Typography | Problem · 说明问题、Logo + CTA · 品牌与行动 |
| [Rolodex Flip](http://localhost:3000/docs/typography/rolodex-flip) | Typography | Hook · 吸引注意、Logo + CTA · 品牌与行动 |
| [Glyph Anatomy](http://localhost:3000/docs/typography/glyph-anatomy) | Typography | 按文案可复用 |
| [Changelog Scroll](http://localhost:3000/docs/typography/changelog-scroll) | Typography | Payoff · 展示结果 |
| [Glass Code Walk](http://localhost:3000/docs/ui-blocks/glass-code-walk) | UI Blocks | 按文案可复用 |
| [Terminal Cursor Zoom](http://localhost:3000/docs/ui-blocks/terminal-cursor-zoom) | UI Blocks | 按文案可复用 |
| [Border Beam](http://localhost:3000/docs/ui-blocks/border-beam) | UI Blocks | Hook · 吸引注意、Logo + CTA · 品牌与行动 |
| [Card Fan](http://localhost:3000/docs/ui-blocks/card-fan) | UI Blocks | 按文案可复用 |
| [Glow Born Card](http://localhost:3000/docs/ui-blocks/glow-born-card) | UI Blocks | Hook · 吸引注意 |
| [Pill Morph](http://localhost:3000/docs/ui-blocks/pill-morph) | UI Blocks | Hook · 吸引注意、Logo + CTA · 品牌与行动 |
| [Card Push Line](http://localhost:3000/docs/ui-blocks/card-push-line) | UI Blocks | 按文案可复用 |
| [Caret Dolly](http://localhost:3000/docs/ui-blocks/caret-dolly) | UI Blocks | 按文案可复用 |
| [Multi File Drop](http://localhost:3000/docs/ui-blocks/multi-file-drop) | UI Blocks | Payoff · 展示结果 |
| [Toggle On](http://localhost:3000/docs/ui-blocks/toggle-on) | UI Blocks | Payoff · 展示结果 |
| [Drop Upload](http://localhost:3000/docs/ui-blocks/drop-upload) | UI Blocks | Payoff · 展示结果 |
| [Macro Tab Name](http://localhost:3000/docs/ui-blocks/macro-tab-name) | UI Blocks | 按文案可复用 |
| [Toolbar Unfurl](http://localhost:3000/docs/ui-blocks/toolbar-unfurl) | UI Blocks | 按文案可复用 |
| [Button to Card](http://localhost:3000/docs/product-scenes/button-to-card) | Product Scenes | 按文案可复用 |
| [Card Create](http://localhost:3000/docs/product-scenes/card-create) | Product Scenes | 按文案可复用 |
| [Mobile Paywall](http://localhost:3000/docs/product-scenes/mobile-paywall) | Product Scenes | Logo + CTA · 品牌与行动 |
| [App Store Listing](http://localhost:3000/docs/product-scenes/app-store-listing) | Product Scenes | Logo + CTA · 品牌与行动 |
| [Home Widget](http://localhost:3000/docs/product-scenes/home-widget) | Product Scenes | Payoff · 展示结果 |
| [Video Call](http://localhost:3000/docs/product-scenes/video-call) | Product Scenes | 按文案可复用 |
| [Live Activity](http://localhost:3000/docs/product-scenes/live-activity) | Product Scenes | Payoff · 展示结果 |
| [Now Playing](http://localhost:3000/docs/product-scenes/now-playing) | Product Scenes | 按文案可复用 |
| [Phone Scroll](http://localhost:3000/docs/product-scenes/phone-scroll) | Product Scenes | Payoff · 展示结果 |
| [Phone Trio](http://localhost:3000/docs/product-scenes/phone-trio) | Product Scenes | Payoff · 展示结果、Logo + CTA · 品牌与行动 |
| [Ride Tracking](http://localhost:3000/docs/product-scenes/ride-tracking) | Product Scenes | Payoff · 展示结果 |
| [Swipe Deck](http://localhost:3000/docs/product-scenes/swipe-deck) | Product Scenes | Payoff · 展示结果、Logo + CTA · 品牌与行动 |
| [Theme Flip](http://localhost:3000/docs/media/theme-flip) | Media | Payoff · 展示结果 |
| [Device Morph](http://localhost:3000/docs/media/device-morph) | Media | Payoff · 展示结果 |

## Payoff · 展示结果

| 组件 | 原分类 | 可复用阶段 |
|---|---|---|
| [Micro Scale Fade](http://localhost:3000/docs/typography/micro-scale-fade) | Typography | Fix · 展示解决方案、Logo + CTA · 品牌与行动 |
| [Scale Down Fade](http://localhost:3000/docs/typography/scale-down-fade) | Typography | Hook · 吸引注意、Logo + CTA · 品牌与行动 |
| [Number Wheel](http://localhost:3000/docs/typography/number-wheel) | Typography | Hook · 吸引注意、Problem · 说明问题 |
| [Exactly](http://localhost:3000/docs/typography/exactly) | Typography | 按文案可复用 |
| [Live Ticker](http://localhost:3000/docs/numbers/live-ticker) | Numbers | Hook · 吸引注意、Problem · 说明问题 |
| [Balance Beam](http://localhost:3000/docs/numbers/balance-beam) | Numbers | Problem · 说明问题 |
| [Share Donut](http://localhost:3000/docs/numbers/share-donut) | Numbers | 按文案可复用 |
| [Growth Line](http://localhost:3000/docs/numbers/growth-line) | Numbers | 按文案可复用 |
| [Chart Morph](http://localhost:3000/docs/numbers/chart-morph) | Numbers | 按文案可复用 |
| [Block City](http://localhost:3000/docs/numbers/block-city) | Numbers | Hook · 吸引注意 |
| [Activity Rings](http://localhost:3000/docs/numbers/activity-rings) | Numbers | 按文案可复用 |
| [Achievement Pop](http://localhost:3000/docs/ui-blocks/achievement-pop) | UI Blocks | Logo + CTA · 品牌与行动 |
| [Send Fountain](http://localhost:3000/docs/product-scenes/send-fountain) | Product Scenes | Fix · 展示解决方案 |
| [Money Send](http://localhost:3000/docs/product-scenes/money-send) | Product Scenes | Fix · 展示解决方案 |
| [Streak Reward](http://localhost:3000/docs/product-scenes/streak-reward) | Product Scenes | 按文案可复用 |
| [Before After](http://localhost:3000/docs/media/before-after) | Media | Problem · 说明问题、Fix · 展示解决方案 |
| [Duet Split](http://localhost:3000/docs/social/duet-split) | Social | Problem · 说明问题、Fix · 展示解决方案 |
| [Rating Laurel](http://localhost:3000/docs/social/rating-laurel) | Social | Logo + CTA · 品牌与行动 |
| [Orbit Node Pill](http://localhost:3000/docs/product-scenes/orbit-node-pill) | Product Scenes | Fix · 展示解决方案 |

## Logo + CTA · 品牌与行动

| 组件 | 原分类 | 可复用阶段 |
|---|---|---|
| [Inline Pill Takeover](http://localhost:3000/docs/typography/inline-pill-takeover) | Typography | 按文案可复用 |
| [Shimmer Sweep](http://localhost:3000/docs/typography/shimmer-sweep) | Typography | Hook · 吸引注意、Payoff · 展示结果 |
| [Bug Dock](http://localhost:3000/docs/typography/bug-dock) | Typography | Hook · 吸引注意、Fix · 展示解决方案 |
| [Crew of One](http://localhost:3000/docs/typography/crew-of-one) | Typography | Hook · 吸引注意 |
| [URL Bar CTA](http://localhost:3000/docs/ui-blocks/url-bar-cta) | UI Blocks | Fix · 展示解决方案 |
| [Blink Cut](http://localhost:3000/docs/logo-stings/blink-cut) | Logo Stings | 按文案可复用 |
| [Giant Mark Backdrop](http://localhost:3000/docs/logo-stings/giant-mark-backdrop) | Logo Stings | 按文案可复用 |
| [Glyph Block Decode](http://localhost:3000/docs/logo-stings/glyph-block-decode) | Logo Stings | 按文案可复用 |
| [Heat Trace](http://localhost:3000/docs/logo-stings/heat-trace) | Logo Stings | 按文案可复用 |
| [Photo Halo](http://localhost:3000/docs/logo-stings/photo-halo) | Logo Stings | 按文案可复用 |
| [Word Burst Cards](http://localhost:3000/docs/logo-stings/word-burst-cards) | Logo Stings | 按文案可复用 |
| [Logo Construct](http://localhost:3000/docs/logo-stings/logo-construct) | Logo Stings | 按文案可复用 |
| [Ripple Mark](http://localhost:3000/docs/logo-stings/ripple-mark) | Logo Stings | 按文案可复用 |
| [Flood Sting](http://localhost:3000/docs/logo-stings/flood-sting) | Logo Stings | 按文案可复用 |
| [Paper Plane](http://localhost:3000/docs/logo-stings/paper-plane) | Logo Stings | 按文案可复用 |

## 通用工具：不强塞进某个叙事章节

Transitions（64）、Camera（9）、Effects（2）、Motion Graphics 背景（1），共 76 个，作为五个部分都可调用的通用工具。叙事章节是“讲什么”，这些工具决定“怎么呈现与交接”。

- 转场：按章节交界选择。上一幕放大、Blur、Fade 退场，对应下一幕从大到小、Blur 消失、Fade 入场；旋转要保持运动方向连续。同一交界只使用一个控制者。现有全库首尾 15f 迁移尚未完成，不将分类等同于已经实现转场适配。
- 镜头：Hook / Problem 可用 Gravity Pile、Impact Shake 强调负担；Fix 可用 Exploded View、Parallax Depth 解释关系；Payoff 可拉回全貌；Logo 段可用 Turntable 或轻微视差，但不必把所有 Camera 都用进一支片子。
- Simulated Cursor：主要用于 Problem / Fix 的操作与点击证据，也可用于 CTA。
- Glass Lens：主要用于 Fix / Payoff 的局部聚焦，不承担业务结果本身。
- Soft Blue Background：通用承载背景，与章节解耦。

完整名单与逐项适用阶段见同目录 JSON / CSV。工具不计入上面五类内容组件数。

## Templates：放在五部分之上

Product Showcase 是完整影片模板，属于五部分的编排容器，不放进其中某一部分。未来 GoInsight Template 同样负责安排场景、叙事时长和交接；分镜组件则独立复用。

## 使用注意

1. Hook 不等于大标题，Problem 不等于红色报错；要由文案和真实产品任务明确语义。
2. Before After、Duet Split 可以横跨 Problem → Payoff；Strikethrough Replace 可以横跨 Problem → Fix；Orbit Node Pill 可以用于 Fix 的协作流程，也可以用于 Payoff 的一致状态。
3. 纯文字动效多数可跨五个部分，优先按节奏选：Hook 快、Problem 有累积、Fix 清晰、Payoff 稳定、CTA 留阅读时间。
4. GoInsight 页面与图表数据来自产品资料；未验证的定量改善不要变成宣传承诺。模板里的示例数字需注明示意。
5. 建议界面提供五个 Stage 筛选和“全部/通用工具/完整模板”视图，保留原技术类别过滤；当前只提供建议，没有改界面。

## 覆盖核对

当前 172 项：五部分内容 95 项，通用工具 76 项，完整模板 1 项。每项均保留原分类与入口，没有重复计算主归属。
