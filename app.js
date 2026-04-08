const input = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const clearBtn = document.getElementById("clearBtn");
const todoList = document.getElementById("todoList");

function addTodo() {
  const text = input.value.trim();

  if (!text) {
    return;
  }

  const li = document.createElement("li");
  li.textContent = text;
  todoList.appendChild(li);

  input.value = "";
  input.focus();
}

addBtn.addEventListener("click", addTodo);
clearBtn.addEventListener("click", () => {
  todoList.innerHTML = "";
  input.focus();
});

input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addTodo();
  }
});
