// Store all lessons
let lessons = [];

// Add Lesson
function addLesson() {
    const topic = document.getElementById("topic").value;
    if (topic === "") return alert("Enter a topic!");

    // Create lesson object
    const lesson = {
        topic: topic,
        createdAt: new Date(),
        score: 50
    };

    // Save lesson
    lessons.push(lesson);

    // Clear input box
    document.getElementById("topic").value = "";

    // Update UI
    renderDashboard();

    // Start demo reminder
    startReminder(lesson);
}

// Render lessons in dashboard
function renderDashboard() {
    const lessonList = document.getElementById("lessonList");
    lessonList.innerHTML = ""; // Clear old content

    lessons.forEach((lesson, index) => {
        const lessonDiv = document.createElement("div");
        lessonDiv.className = "lesson";
        lessonDiv.innerHTML = `
            <p><strong>Topic:</strong> ${lesson.topic}</p>
            <p><strong>Memory Score:</strong> ${lesson.score}</p>
            <button onclick="rememberLesson(${index})">✅ Remember</button>
            <button onclick="forgotLesson(${index})">❌ Forgot</button>
            <hr>
        `;
        lessonList.appendChild(lessonDiv);
    });
}

// Feedback - Remember
function rememberLesson(index) {
    lessons[index].score = Math.min(lessons[index].score + 10, 100);
    renderDashboard();
}

// Feedback - Forgot
function forgotLesson(index) {
    lessons[index].score = Math.max(lessons[index].score - 10, 0);
    renderDashboard();
}

// Reminder System (Demo Mode)
function startReminder(lesson) {
    setTimeout(() => {
        alert("📢 Revise: " + lesson.topic);
    }, 5000); // 5 seconds demo
}