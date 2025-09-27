const form = document.querySelector("#form");
const input = document.querySelector("#input");
const todosUL = document.querySelector("#list");
const btn = document.getElementById("darkBtn");
const body = document.body;

// Dark mode toggle
btn.addEventListener("click", (e) => {
    e.preventDefault(); // form submit bo‘lib ketmasligi uchun
    body.classList.toggle("dark");
    btn.textContent = body.classList.contains("dark") ? "☀️" : "🌙";
});

let todo = "";
const storedTodos = JSON.parse(localStorage.getItem("todos"));
let todos = storedTodos ? storedTodos : [];

// Todo-larni chiqarish
const drawTodos = (dtodos) => {
    todosUL.textContent = "";
    dtodos.forEach((todo) => {
        todosUL.innerHTML += `<li>
            <input type='checkbox' ${todo.isDone ? "checked" : ""} onchange="toggleCheck(${todo.id})"/>
            <span class="${todo.isDone ? "done" : ""}">${todo.title}</span>
            <button onclick="deleteTodo(${todo.id})">❌</button>
        </li>`;
    });
};

drawTodos(todos);

// Todo-ni o‘chirish
function deleteTodo(id) {
    todos = todos.filter((todo) => todo.id !== id);
    localStorage.setItem("todos", JSON.stringify(todos));
    drawTodos(todos);
}

// Checkbox bosilganda
function toggleCheck(id) {
    todos = todos.map((todo) =>
        todo.id === id ? { ...todo, isDone: !todo.isDone } : todo
    );
    localStorage.setItem("todos", JSON.stringify(todos));
    drawTodos(todos);
}

// Inputdan qiymat olish
input.addEventListener("input", (e) => {
    todo = e.target.value;
});

// Yangi todo qo‘shish
form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (todo.trim() === "") return;
    const newtodo = {
        id: Date.now(),
        title: todo,
        isDone: false,
    };
    todos.push(newtodo);
    localStorage.setItem("todos", JSON.stringify(todos));
    drawTodos(todos);
    input.value = "";
    todo = "";
});
