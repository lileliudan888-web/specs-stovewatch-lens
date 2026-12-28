# Lens Studio 导入说明

1. 新建 Lens Studio 工程（官方建议 5.25，登录有问题时用 5.23.2）。
2. 场景中放一个圆环模型（或 Torus）+ 一个 Text 组件，组合成计时器卡片，位置放在模拟锅具上方。
3. 新建 Script 资源，粘贴 `Scripts/StoveTimerController.js`，挂到圆环对象上。
4. Inspector 绑定：timerText → 数字文本组件；ringObject → 圆环对象；durationSeconds 先设 10 方便测试。
5. 交互：给卡片加交互组件，触发事件调用脚本的 `startPause()`，长按调用 `reset()`。
6. 世界锚定：开启 World Tracking，把卡片锚定在桌面/灶台平面上。
7. 在 Preview 中录屏验证：开始、暂停、完成脉冲、转头后圆环是否留在原地。

⚠️ 以上步骤尚未实跑：本机无 Lens Studio。导入后如遇 API 差异（如 vec4 输入格式、Text 组件绑定），以 Lens Studio 当前版本文档为准修正，并把实测结果回填仓库 README 的未验证清单。
