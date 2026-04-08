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
  li.className = "todo-item";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "todo-checkbox";

  const textSpan = document.createElement("span");
  textSpan.className = "todo-text";
  textSpan.textContent = text;

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.className = "todo-delete-btn";
  deleteBtn.textContent = "删除";

  checkbox.addEventListener("change", () => {
    li.classList.toggle("completed", checkbox.checked);
  });

  deleteBtn.addEventListener("click", () => {
    li.remove();
    input.focus();
  });

  li.append(checkbox, textSpan, deleteBtn);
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
