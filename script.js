// ======================
// HERO SECTION
// ======================

const welcomeMessage =
document.getElementById(
    "welcomeMessage"
);

const currentDate =
document.getElementById(
    "currentDate"
);

const currentTime =
document.getElementById(
    "currentTime"
);

const quote =
document.getElementById(
    "quote"
);

const heroProductivity =
document.getElementById(
    "heroProductivity"
);


// Motivational Quotes

const quotes = [

    "Small progress is still progress.",

    "Discipline beats motivation.",

    "Success starts with consistency.",

    "Focus on progress, not perfection.",

    "Study now, shine later.",

    "Dream big. Start small.",

    "Consistency creates excellence."

];


// Greeting

function updateGreeting(){

    const hour =
    new Date().getHours();

    let greeting = "";

    if(hour < 12){

        greeting =
        "Good Morning ☀️";

    }
    else if(hour < 18){

        greeting =
        "Good Afternoon 🌤";

    }
    else{

        greeting =
        "Good Evening 🌙";

    }

    welcomeMessage.textContent =
    greeting;

}


// Date

function updateDate(){

    const today =
    new Date();

    currentDate.textContent =
    today.toDateString();

}


// Clock

function updateClock(){

    const now =
    new Date();

    currentTime.textContent =
    now.toLocaleTimeString();

}


// Random Quote

function loadQuote(){

    const randomIndex =
    Math.floor(
        Math.random() *
        quotes.length
    );

    quote.textContent =
    quotes[randomIndex];

}


// Update Productivity

function updateHeroProductivity(){

    const total =
    document.querySelectorAll(
        "#taskList li"
    ).length;

    const completed =
    document.querySelectorAll(
        ".completed"
    ).length;

    let productivity = 0;

    if(total > 0){

        productivity =
        Math.round(
            (completed / total) * 100
        );

    }

    heroProductivity.textContent =
    productivity + "%";

}


// Initialize Hero

updateGreeting();

updateDate();

updateClock();

loadQuote();

updateHeroProductivity();


// Live Clock

setInterval(
    updateClock,
    1000
);
 
 // ======================
// DATA
// ======================

let tasks = [];

// ======================
// SELECT ELEMENTS
// ======================

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const activeTasks = document.getElementById("activeTasks");
const productivityScore = document.getElementById("productivityScore");

// ======================
// EVENT LISTENER
// ======================

addTaskBtn.addEventListener("click", addTask);

// ======================
// ADD TASK
// ======================

function addTask() {

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    const task = {
        text: taskText,
        completed: false
    };

    tasks.push(task);

    saveTasks();

    createTaskElement(
        task.text,
        task.completed
    );

    updateStatistics();

    taskInput.value = "";

}

// ======================
// CREATE TASK ELEMENT
// ======================

function createTaskElement(
    taskText,
    isCompleted = false
) {

    const li = document.createElement("li");

    li.className =
        "list-group-item d-flex justify-content-between align-items-center";

    const taskSpan =
        document.createElement("span");

    taskSpan.textContent =
        taskText;

    if (isCompleted) {
        taskSpan.classList.add(
            "completed"
        );
    }

    const buttonContainer =
        document.createElement("div");

    // COMPLETE BUTTON

    const completeBtn =
        document.createElement("button");

    completeBtn.textContent = "✓";

    completeBtn.className =
        "btn btn-success btn-sm me-2";

    completeBtn.addEventListener(
        "click",
        function () {

            taskSpan.classList.toggle(
                "completed"
            );

            updateTaskStatus(
                taskText
            );

            updateStatistics();

        }
    );

    // DELETE BUTTON

    const deleteBtn =
        document.createElement("button");

    deleteBtn.textContent =
        "Delete";

    deleteBtn.className =
        "btn btn-danger btn-sm";

    deleteBtn.addEventListener(
        "click",
        function () {

            li.remove();

            deleteTask(
                taskText
            );

            updateStatistics();

        }
    );

    buttonContainer.appendChild(
        completeBtn
    );

    buttonContainer.appendChild(
        deleteBtn
    );

    li.appendChild(
        taskSpan
    );

    li.appendChild(
        buttonContainer
    );

    taskList.appendChild(
        li
    );

}

// ======================
// UPDATE DASHBOARD
// ======================

function updateStatistics() {

    const allTasks =
        document.querySelectorAll(
            "#taskList li"
        );

    const completed =
document.querySelectorAll(
    "#taskList .completed"
);

    const total =
        allTasks.length;

    const completedCount =
        completed.length;

    const activeCount =
        total - completedCount;

    let productivity = 0;

    if (total > 0) {

        productivity = Math.round(
            (completedCount / total) * 100
        );

    }

    totalTasks.textContent =
        total;

    completedTasks.textContent =
        completedCount;

    activeTasks.textContent =
        activeCount;

    productivityScore.textContent =
        productivity + "%";
    updateHeroProductivity();

}

// ======================
// SAVE TASKS
// ======================

function saveTasks() {

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}

// ======================
// LOAD TASKS
// ======================

function loadTasks() {

    const storedTasks =
        localStorage.getItem(
            "tasks"
        );

    if (storedTasks) {

        tasks =
            JSON.parse(
                storedTasks
            );

        tasks.forEach(
            task => {

                createTaskElement(
                    task.text,
                    task.completed
                );

            }
        );

    }

}

// ======================
// DELETE TASK
// ======================

function deleteTask(
    taskText
) {

    tasks =
        tasks.filter(
            task =>
                task.text !== taskText
        );

    saveTasks();

}

// ======================
// UPDATE TASK STATUS
// ======================

function updateTaskStatus(
    taskText
) {

    tasks.forEach(
        task => {

            if (
                task.text === taskText
            ) {

                task.completed =
                    !task.completed;

            }

        }
    );

    saveTasks();

}

// ======================
// INITIALIZE APP
// ======================

loadTasks();

updateStatistics();
// ======================
// POMODORO TIMER
// ======================

const timerDisplay =
document.getElementById(
    "timerDisplay"
);

const startBtn =
document.getElementById(
    "startBtn"
);

const pauseBtn =
document.getElementById(
    "pauseBtn"
);

const resetBtn =
document.getElementById(
    "resetBtn"
);

let timer;

let timeLeft = 1500;

let isRunning = false;

function updateTimerDisplay(){

    const minutes =
    Math.floor(
        timeLeft / 60
    );

    const seconds =
    timeLeft % 60;

    timerDisplay.textContent =
    `${String(minutes)
    .padStart(2,"0")}
    :
    ${String(seconds)
    .padStart(2,"0")}`;

}

function startTimer(){

    if(isRunning){
        return;
    }

    isRunning = true;

    timer =
    setInterval(
        function(){

            if(timeLeft > 0){

                timeLeft--;

                updateTimerDisplay();

            }else{

                clearInterval(
                    timer
                );

                isRunning =
                false;

                alert(
                "Pomodoro Complete!"
                );

            }

        },
        1000
    );

}

function pauseTimer(){

    clearInterval(
        timer
    );

    isRunning =
    false;

}

function resetTimer(){

    clearInterval(
        timer
    );

    isRunning =
    false;

    timeLeft =
    1500;

    updateTimerDisplay();

}

startBtn.addEventListener(
    "click",
    startTimer
);

pauseBtn.addEventListener(
    "click",
    pauseTimer
);

resetBtn.addEventListener(
    "click",
    resetTimer
);

updateTimerDisplay();
// ======================
// NOTES MODULE
// ======================

const notesArea =
document.getElementById(
    "notesArea"
);

function saveNotes(){

    localStorage.setItem(
        "notes",
        notesArea.value
    );

}

function loadNotes(){

    const savedNotes =
    localStorage.getItem(
        "notes"
    );

    if(savedNotes){

        notesArea.value =
        savedNotes;

    }

}

notesArea.addEventListener(
    "input",
    saveNotes
);

loadNotes();
// ======================
// GOALS MODULE
// ======================

let goals = [];

const goalInput =
document.getElementById("goalInput");

const addGoalBtn =
document.getElementById("addGoalBtn");

const goalList =
document.getElementById("goalList");

const goalProgress =
document.getElementById("goalProgress");

addGoalBtn.addEventListener(
    "click",
    addGoal
);

function addGoal(){

    const goalText =
    goalInput.value.trim();

    if(goalText === ""){
        alert(
            "Please enter a goal"
        );
        return;
    }

    const goal = {

        text: goalText,

        completed: false

    };

    goals.push(goal);

    saveGoals();

    createGoalElement(
        goal.text,
        goal.completed
    );

    updateGoalProgress();

    goalInput.value = "";

}

function createGoalElement(
    goalText,
    isCompleted = false
){

    const li =
    document.createElement("li");

    li.className =
    "list-group-item d-flex justify-content-between align-items-center";

    const goalSpan =
    document.createElement("span");

    goalSpan.textContent =
    goalText;

    if(isCompleted){

        goalSpan.classList.add(
            "completed"
        );

    }

    const buttonContainer =
    document.createElement("div");

    const completeBtn =
    document.createElement("button");

    completeBtn.textContent =
    "✓";

    completeBtn.className =
    "btn btn-success btn-sm me-2";

    completeBtn.addEventListener(
        "click",
        function(){

            goalSpan.classList.toggle(
                "completed"
            );

            updateGoalStatus(
                goalText
            );

            updateGoalProgress();

        }
    );

    const deleteBtn =
    document.createElement("button");

    deleteBtn.textContent =
    "Delete";

    deleteBtn.className =
    "btn btn-danger btn-sm";

    deleteBtn.addEventListener(
        "click",
        function(){

            li.remove();

            deleteGoal(
                goalText
            );

            updateGoalProgress();

        }
    );

    buttonContainer.appendChild(
        completeBtn
    );

    buttonContainer.appendChild(
        deleteBtn
    );

    li.appendChild(
        goalSpan
    );

    li.appendChild(
        buttonContainer
    );

    goalList.appendChild(
        li
    );

}

function updateGoalProgress(){

    const total =
    goals.length;

    const completed =
    goals.filter(
        goal =>
        goal.completed
    ).length;

    let percentage = 0;

    if(total > 0){

        percentage =
        Math.round(
            (completed / total)
            * 100
        );

    }

    goalProgress.style.width =
    percentage + "%";

    goalProgress.textContent =
    percentage + "%";

}

function saveGoals(){

    localStorage.setItem(
        "goals",
        JSON.stringify(goals)
    );

}

function loadGoals(){

    const storedGoals =
    localStorage.getItem(
        "goals"
    );

    if(storedGoals){

        goals =
        JSON.parse(
            storedGoals
        );

        goals.forEach(
            goal => {

                createGoalElement(
                    goal.text,
                    goal.completed
                );

            }
        );

        updateGoalProgress();

    }

}

function deleteGoal(
    goalText
){

    goals =
    goals.filter(
        goal =>
        goal.text !== goalText
    );

    saveGoals();

}

function updateGoalStatus(
    goalText
){

    goals.forEach(
        goal => {

            if(
                goal.text === goalText
            ){

                goal.completed =
                !goal.completed;

            }

        }
    );

    saveGoals();

}

loadGoals();