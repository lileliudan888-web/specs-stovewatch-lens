// StoveWatch — 锅上方倒计时圆环控制器
// 导入方式：Lens Studio 工程中新建 Script 资源，粘贴本文件内容，
// 挂到圆环的 SceneObject 上，并在 Inspector 中绑定下方输入项。
// ⚠️ 本脚本尚未在 Lens Studio Preview 中实跑验证（见仓库 README 未验证清单）。

//@input Component.Text timerText {"label":"倒计时数字文本"}
//@input SceneObject ringObject {"label":"圆环对象"}
//@input float durationSeconds = 300 {"label":"默认时长(秒)"}
//@input vec4 colorRunning = {0.2, 0.9, 0.7, 1.0} {"label":"进行中颜色"}
//@input vec4 colorWarning = {1.0, 0.6, 0.1, 1.0} {"label":"最后10秒颜色"}
//@input vec4 colorDone = {1.0, 0.2, 0.2, 1.0} {"label":"完成颜色"}

var state = "idle"; // idle | running | paused | done
var remaining = script.durationSeconds;
var lastTime = getTime();
var baseScale = null;

function formatTime(sec) {
    sec = Math.max(0, Math.ceil(sec));
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return m + ":" + (s < 10 ? "0" : "") + s;
}

function progress() {
    if (script.durationSeconds <= 0) return 0;
    return Math.max(0, Math.min(1, remaining / script.durationSeconds));
}

function refreshVisual() {
    if (script.timerText) {
        script.timerText.text = formatTime(remaining);
    }
    if (script.ringObject) {
        var tr = script.ringObject.getTransform();
        if (!baseScale) baseScale = tr.getLocalScale();
        // 用圆环缩放粗略表现剩余比例；正式版改为材质环段参数（待 Preview 调试）
        var p = 0.35 + 0.65 * progress();
        var pulse = 1.0;
        if (state === "done") {
            pulse = 1.0 + 0.12 * Math.sin(getTime() * 6.0);
        }
        tr.setLocalScale(new vec3(baseScale.x * p * pulse,
                                  baseScale.y * p * pulse,
                                  baseScale.z));
    }
}

// 供交互组件（捏合/点击）调用：开始 / 暂停 / 完成复位
script.startPause = function () {
    if (state === "idle" || state === "paused") {
        state = "running";
    } else if (state === "running") {
        state = "paused";
    } else if (state === "done") {
        script.reset();
    }
    refreshVisual();
};

// 供长捏调用：复位到默认时长
script.reset = function () {
    state = "idle";
    remaining = script.durationSeconds;
    refreshVisual();
};

// 供时长选择圆点调用（设计稿功能，未实跑）
script.setDuration = function (seconds) {
    script.durationSeconds = seconds;
    script.reset();
};

var updateEvent = script.createEvent("UpdateEvent");
updateEvent.bind(function () {
    var now = getTime();
    var dt = now - lastTime;
    lastTime = now;
    if (state === "running") {
        remaining -= dt;
        if (remaining <= 0) {
            remaining = 0;
            state = "done";
            print("StoveWatch: time up");
        }
    }
    if (state === "running" || state === "done") {
        refreshVisual();
    }
});

refreshVisual();
print("StoveWatch ready, state=" + state + ", duration=" + script.durationSeconds);
