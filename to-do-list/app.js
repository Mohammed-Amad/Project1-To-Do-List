
const KEY = "todos-clean";
const form = document.getElementById("form");
const input = document.getElementById("input");
const list = document.getElementById("list");
const empty = document.getElementById("empty");


let todos = JSON.parse(localStorage.getItem(KEY) || "[]");


function draw() {
  list.innerHTML = "";
  empty.hidden = todos.length !== 0;
  for (let i = 0; i < todos.length; i++) {
    const t = todos[i];

    const li = document.createElement("li");
    li.className = "item" + (t.done ? " done" : "");

    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.checked = t.done;
    cb.onchange = () => {
      t.done = cb.checked;
      localStorage.setItem(KEY, JSON.stringify(todos));
      li.classList.toggle("done", t.done);
    };

    const txt = document.createElement("span");
    txt.className = "txt";
    txt.textContent = t.text;

    const del = document.createElement("button");
    del.className = "btn-del";
    del.textContent = "Delete";
    del.onclick = () => {
      todos.splice(i, 1);
      localStorage.setItem(KEY, JSON.stringify(todos));
      draw();
    };

    li.append(cb, txt, del);
    list.appendChild(li);
  }
}


form.onsubmit = (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  todos.push({ text, done: false });
  input.value = "";
  localStorage.setItem(KEY, JSON.stringify(todos));
  draw();
};


draw();
