
// @ts-nocheck
// =========================
// 網站初始化
// =========================

console.log("Javascript已連結，準備進行互動...");

let visitorname = prompt("請輸入您的姓名：");

if (visitorname === "" || visitorname === null) {
    visitorname = "訪客";
}

alert("Hello " + visitorname + "，歡迎來到我的網站！");

// 更新 Logo
const logoElement = document.getElementById("main-logo");
if (logoElement) {
    logoElement.innerText = visitorname + "'s Website";
}

// 更新標題
const titleElement = document.getElementById("hero-title");
if (titleElement) {
    titleElement.innerHTML =
        '我的未來，由<span class="highlight">' +
        visitorname +
        "</span>主宰";
}

// =========================
// 標題顏色切換
// =========================

function changeColor() {

    const highlight =
        document.querySelector(".highlight");

    if (!highlight) return;

    if (highlight.style.color === "red") {
        highlight.style.color = "aqua";
    } else {
        highlight.style.color = "red";
    }
}

// =========================
// 通知權限
// =========================

document.addEventListener("DOMContentLoaded", () => {

    if ("Notification" in window) {

        if (Notification.permission === "default") {

            Notification.requestPermission()
                .then(permission => {

                    console.log(
                        "通知權限：",
                        permission
                    );

                });

        }
    }

});

// =========================
// 桌面通知
// =========================

function notifyUser(task,reminderTime0bj) {

    if (!("Notification" in window)) {
        alert("瀏覽器不支援通知功能");
        return;
    }

    if (Notification.permission === "granted") {

        const date0bj =
            new Date(reminderTime0bj);
            if(isNaN(date0bj.getTime())) {
                console.error("無效的時間物件");return;}
            const formattedTime =date0bj.toLocaleTimeString([],{
                hour: "2-digit",
                minute: "2-digit"
             });

        new Notification("Reminder ⏰", {
            body:
                `時間到了：${task} (${formattedTime})`
        });

    } else {

        alert(`提醒：${task}`);

    }
}

// =========================
// 排程提醒
// =========================

function scheduleReminder(task, time) {

    const now = new Date();

    const reminderTime =
        new Date(time);
    
    if (isNaN(reminderTime.getTime())) {
        console.error("排程失敗:輸入的時間無效",time);return;
    }

    const delay =
        reminderTime.getTime() - now.getTime();

    console.log(
        "目前時間：",
        now
    );

    console.log(
        "提醒時間：",
        reminderTime
    );

    console.log(
        "延遲(ms)：",
        delay
    );

    if (delay > 0) {

        setTimeout(() => {

            console.log(
                "提醒觸發：",
                task
            );

            notifyUser(
                task,
                reminderTime
            );

        }, delay);

    } else {

        alert(
            "提醒時間不能是過去時間！"
        );

    }
}

// =========================
// 新增待辦事項
// =========================

function addTodo() {

    const input =
        document.getElementById(
            "todo-input"
        );

    const timeInput =
        document.getElementById(
            "todo-time"
        );

    const todoList =
        document.getElementById(
            "todo-list"
        );

    const task =
        input.value.trim();

    const reminderTime =
        timeInput.value;

    if (task === "") {

        alert(
            "請輸入待辦事項！"
        );

        return;
    }

    const li =
        document.createElement(
            "li"
        );

    li.className =
        "todo-item";

    const textSpan =
        document.createElement(
            "span"
        );

    textSpan.textContent =
        task;

    const timeSpan =
        document.createElement(
            "span"
        );

    if (reminderTime) {

        timeSpan.textContent =
            " ⏰ " +
            new Date(
                reminderTime
            ).toLocaleString();

    } else {

        timeSpan.textContent =
            " 📋 無提醒時間";

    }

    li.appendChild(textSpan);
    li.appendChild(timeSpan);

    // 單擊完成

    li.addEventListener(
        "click",
        function () {

            this.classList.toggle(
                "completed"
            );

        }
    );

    // 雙擊刪除

    li.addEventListener(
        "dblclick",
        function () {

            this.remove();

        }
    );

    todoList.appendChild(li);

    // 啟動提醒

    if (reminderTime) {

        scheduleReminder(
            task,
            reminderTime
        );

    }

    input.value = "";
    timeInput.value = "";
}

// =========================
// AI 助理
// =========================

document.addEventListener(
    "DOMContentLoaded",
    () => {

        const sendBtn =
            document.getElementById(
                "send-btn"
            );

        const userInput =
            document.getElementById(
                "user-input"
            );

        const aiResponse =
            document.getElementById(
                "ai-response"
            );

        if (
            sendBtn &&
            userInput &&
            aiResponse
        ) {

            sendBtn.addEventListener(
                "click",
                function () {

                    const userMessage =
                        userInput.value.trim();

                    if (
                        userMessage === ""
                    ) {

                        alert(
                            "請輸入指令！"
                        );

                        return;
                    }

                    setTimeout(() => {

                        // 淺色模式

                        if (
                            userMessage.includes(
                                "淺色"
                            ) ||
                            userMessage.includes(
                                "白天"
                            )
                        ) {

                            document.body.className =
                                "theme-light";

                            aiResponse.innerText =
                                "AI助理：已切換至淺色模式！";
                        }

                        // 駭客模式

                        else if (
                            userMessage.includes(
                                "綠色"
                            ) ||
                            userMessage.includes(
                                "駭客"
                            )
                        ) {

                            document.body.className =
                                "theme-matrix";

                            aiResponse.innerText =
                                "AI助理：已啟動駭客矩陣模式！";
                        }

                        // 深色模式

                        else if (
                            userMessage.includes(
                                "深色"
                            ) ||
                            userMessage.includes(
                                "晚上"
                            )
                        ) {

                            document.body.className =
                                "";

                            aiResponse.innerText =
                                "AI助理：已恢復深色模式！";
                        }

                        // AI新增待辦事項

                        else if (
                            userMessage.startsWith(
                                "新增待辦"
                            )
                        ) {

                            const task =
                                userMessage
                                    .replace(
                                        "新增待辦",
                                        ""
                                    )
                                    .trim();

                            if (
                                task !== ""
                            ) {

                                document.getElementById(
                                    "todo-input"
                                ).value =
                                    task;

                                addTodo();

                                aiResponse.innerText =
                                    "AI助理：已新增待辦事項【" +
                                    task +
                                    "】";
                            }
                        }

                        // 功能說明

                        else if (
                            userMessage.includes(
                                "功能"
                            )
                        ) {

                            aiResponse.innerText =
                                "可用指令：淺色、深色、駭客、功能、新增待辦 買晚餐";
                        }

                        else {

                            aiResponse.innerText =
                                "AI助理：我收到你的訊息「" +
                                userMessage +
                                "」，但目前尚未支援此功能。";
                        }

                    }, 300);

                    userInput.value = "";

                }
            );
        }

        // Enter新增待辦

        const todoInput =
            document.getElementById(
                "todo-input"
            );

        if (todoInput) {

            todoInput.addEventListener(
                "keypress",
                function (e) {

                    if (
                        e.key === "Enter"
                    ) {

                        addTodo();

                    }

                }
            );

        }

    }
);

