// main variables
const formCreate = document.getElementById("form-create");
const listGroup = document.getElementById("list-group");
const closeBtn = document.getElementById("close-btn");
const modal = document.getElementById("modal");
const formEdit = document.getElementById("form-edit");
const overlay = document.getElementById("overlay");

const allCtg = document.getElementById("all-ctg");
const tasksCtg = document.getElementById("tasks-ctg");
const doneCtg = document.getElementById("done-ctg");
const delCtg = document.getElementById("del-ctg");

const allCount = document.getElementById("all-count");
const tasksCount = document.getElementById("tasks-count");
const doneCount = document.getElementById("done-count");
const delCount = document.getElementById("del-count");

const userName = prompt("Please enter your name");
const name = document.getElementById("userName");
if (userName.length) {
    name.textContent = `Hi, ${userName}`;
}
// time variables
const time = document.getElementById("time");
const fullDay = document.getElementById("full-day");

let editItemId;
let currentCategory = "all";

// todos
let todos = JSON.parse(localStorage.getItem("lists")) || [];
todos = todos.map((item) => ({ deleted: false, ...item }));

// set Todos
function setTodo() {
    localStorage.setItem("lists", JSON.stringify(todos));
}

function getFilteredTodos() {
    switch (currentCategory) {
        case "tasks":
            return todos.filter((item) => !item.done && !item.deleted);
        case "done":
            return todos.filter((item) => item.done && !item.deleted);
        case "deleted":
            return todos.filter((item) => item.deleted);
        default: // 'all'
            return todos.filter((item) => !item.deleted);
    }
}

function updateCategoryCounts() {
    allCount.textContent = todos.filter((item) => !item.deleted).length;
    tasksCount.textContent = todos.filter(
        (item) => !item.done && !item.deleted,
    ).length;
    doneCount.textContent = todos.filter(
        (item) => item.done && !item.deleted,
    ).length;
    delCount.textContent = todos.filter((item) => item.deleted).length;
}

// show Todos
function showTodos() {
    updateCategoryCounts();
    const filtered = getFilteredTodos();
    listGroup.innerHTML = "";

    if (!filtered.length) {
        listGroup.innerHTML = `<p style="text-align:center; font-size:14px; color:#969eb1;">This position is empty</p>`;
        return;
    }

    filtered.forEach((item) => {
        const realIndex = todos.indexOf(item);

        if (item.deleted) {
            listGroup.innerHTML += `
                <li class="list-group-item row ${item.done ? "done-item" : ""}">
                    ${item.text}
                    <div class="todo-icons row">
                        <span>${item.time}</span>
                        <img class="restore-btn" onclick="restoreTodo(${realIndex})" src="./images/restore.png" alt="">
                        <img onclick="purgeTodo(${realIndex})" src="./images/delete.png" alt="">
                    </div>
                </li>
            `;
        } else {
            listGroup.innerHTML += `
                <li class="list-group-item row ${item.done ? "done-item" : ""}">
                    ${item.text}
                    <div class="todo-icons row">
                        <span>${item.time}</span>
                        <img onclick="editTodo(${realIndex})" src="./images/edit.png" alt="">
                        <img onclick="deleteTodo(${realIndex})" src="./images/delete.png" alt="">
                        <div class="checked-icons row">
                            <img onclick="completeTodo(${realIndex})" class="undone" src="./images/${item.done ? "done" : "circle"}.png" alt="">
                        </div>
                    </div>
                </li>
            `;
        }
    });
}

// time
function getTime() {
    const months = [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
    ];
    const now = new Date();
    const minute =
        now.getMinutes() < 10 ? "0" + now.getMinutes() : now.getMinutes();
    const hour = now.getHours() < 10 ? "0" + now.getHours() : now.getHours();
    const day = now.getDate() < 10 ? "0" + now.getDate() : now.getDate();
    const month_num =
        now.getMonth() < 9 ? "0" + (now.getMonth() + 1) : now.getMonth() + 1;
    const month = months[now.getMonth()];
    const year = now.getFullYear();

    time.textContent = `${hour}:${minute}`;
    fullDay.innerHTML = `${day} ${month}, ${year}`;
    return `${hour}:${minute}, ${day}.${month_num}.${year}`;
}
setInterval(getTime, 1000);

// getTodo
formCreate.addEventListener("submit", (e) => {
    e.preventDefault();
    const todoText = formCreate["input-create"].value.trim();
    if (todoText.length) {
        todos.push({
            done: false,
            deleted: false,
            text: todoText,
            time: getTime(),
        });
        formCreate.reset();
        setTodo();
        setActiveCategory("all");
    } else {
        alert("You didn't write task. Please enter your task...");
    }
});

// completeTodo
function completeTodo(id) {
    todos[id].done = !todos[id].done;
    setTodo();
    showTodos();
}

// deleteTodo
function deleteTodo(id) {
    todos[id].deleted = true;
    setTodo();
    showTodos();
}

// restoreTodo
function restoreTodo(id) {
    todos[id].deleted = false;
    setTodo();
    showTodos();
}

// purgeTodo
function purgeTodo(id) {
    todos.splice(id, 1);
    setTodo();
    showTodos();
}

// editTodo
formEdit.addEventListener("submit", (e) => {
    e.preventDefault();
    const todoText = formEdit["input-create"].value.trim();
    formEdit.reset();
    if (todoText.length) {
        todos[editItemId].text = todoText;
        setTodo();
        showTodos();
        close();
    } else {
        alert("You didn't change your task. Please change your task...");
    }
});
function editTodo(id) {
    open();
    editItemId = id;
    formEdit["input-create"].value = todos[editItemId].text;
}

closeBtn.addEventListener("click", close);
function close() {
    modal.classList.add("hidden");
    overlay.classList.add("hidden");
}
function open() {
    modal.classList.remove("hidden");
    overlay.classList.remove("hidden");
}

function setActiveCategory(category) {
    currentCategory = category;

    [allCtg, tasksCtg, doneCtg, delCtg].forEach((el) =>
        el.classList.remove("active"),
    );
    if (category === "all") allCtg.classList.add("active");
    if (category === "tasks") tasksCtg.classList.add("active");
    if (category === "done") doneCtg.classList.add("active");
    if (category === "deleted") delCtg.classList.add("active");

    showTodos();
}

allCtg.addEventListener("click", () => setActiveCategory("all"));
tasksCtg.addEventListener("click", () => setActiveCategory("tasks"));
doneCtg.addEventListener("click", () => setActiveCategory("done"));
delCtg.addEventListener("click", () => setActiveCategory("deleted"));

showTodos();