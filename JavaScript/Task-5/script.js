
const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const priority = document.getElementById("priority-select");
const list = document.getElementById("task-list");
const counter = document.getElementById("task-counter");
const clearBtn = document.getElementById("clear-completed");
const themeBtn = document.getElementById("theme-toggle");
const filters = document.querySelectorAll(".filter-btn");

let tasks = [];
try {
    tasks = JSON.parse(localStorage.getItem("focusboard_tasks")) || [];
}catch(err) {
  tasks = [];
}
let currentFilter = "all";

function saveTasks() {
 localStorage.setItem("focusboard_tasks", JSON.stringify(tasks));
}

form.addEventListener("submit", function(e) {
    e.preventDefault();
    let text = input.value.trim();
    let level = priority.value;
    if(text === "") return;
    let obj = {
        id: Date.now(),
      text: text,
        priority: level,
      completed: false
    };
    tasks.push(obj);
    saveTasks();
    renderTasks();
    form.reset();
    priority.value = "medium";
});

function renderTasks() {
    list.innerHTML = "";
    let showTasks = tasks.filter(function(t) {
        if(currentFilter === "active") {
          return !t.completed;
        }
        else if(currentFilter === "completed"){
            return t.completed;
        }
        return true;
    });
    showTasks.forEach(function(t) {
      let li = document.createElement("li");
        li.className = "task-item priority-" + t.priority;
      if(t.completed) {
          li.classList.add("completed");
        }
        let content = document.createElement("div");
      content.className = "task-content";

        let check = document.createElement("input");
        check.type = "checkbox";
        
      check.checked = t.completed;
        let name = document.createElement("span");
      name.className = "task-text";
        name.textContent = t.text;
        name.title = "Double click to edit";
        let badge = document.createElement("span");
      badge.className = "priority " + t.priority;
        badge.textContent = t.priority;
        let del = document.createElement("button");
        del.className = "delete-btn";
      del.type = "button";
        del.textContent = "✕";

        check.addEventListener("change", function() {
          tasks = tasks.map(function(item) {
                if(item.id === t.id) {
                  return {
                        ...item,
                    completed: check.checked
                    };
                }
              return item;
            });
          saveTasks();
            renderTasks();
        });

        del.addEventListener("click", function() {
            tasks = tasks.filter(function(item) {
              return item.id !== t.id;
            });
            saveTasks();
          renderTasks();
        });

        name.addEventListener("dblclick", function() {
            let edit = document.createElement("input");
          edit.type = "text";
            edit.value = t.text;
            edit.className = "edit-input";
          name.replaceWith(edit);
            edit.focus();
          edit.select();

            function finishEditing(save) {
              if(!edit.isConnected) return;
                if(save) {
                    let newName = edit.value.trim();
                  if(newName !== "") {
                        tasks = tasks.map(function(item) {
                          if(item.id === t.id) {
                                return {
                                    ...item,
                                  text: newName
                                };
                            }
                            return item;
                        });
                        saveTasks();
                    }
                }
              renderTasks();
            }

            edit.addEventListener("keydown", function(e) {
                if(e.key === "Enter"){
                  finishEditing(true);
                }
                else if(e.key === "Escape") {
                    finishEditing(false);
                }
            });
            edit.addEventListener("blur", function() {
              finishEditing(true);
            });
        });
    content.appendChild(check);
    content.appendChild(name);
    content.appendChild(badge);
      li.appendChild(content);
      li.appendChild(del);
        list.appendChild(li);
    });

    let left = tasks.filter(function(t) {
      return !t.completed;
    }).length;
    counter.textContent = left + (left === 1 ? " task remaining" : " tasks remaining");
}

filters.forEach(function(btn) {
    btn.addEventListener("click", function() {
      currentFilter = btn.dataset.filter;
        filters.forEach(function(b) {
            b.classList.remove("active");
        });
      btn.classList.add("active");
        renderTasks();
    });
});

clearBtn.addEventListener("click", function() {
  tasks = tasks.filter(function(t) {
        return !t.completed;
    });
    saveTasks();
  renderTasks();
});

themeBtn.addEventListener("click", function() {
    let theme = document.documentElement.getAttribute("data-theme");
    if(theme === "dark") {
        document.documentElement.setAttribute("data-theme", "light");
      themeBtn.textContent = "🌙 Dark Mode";
        localStorage.setItem("focusboard_theme", "light");
    }
    else {
      document.documentElement.setAttribute("data-theme", "dark");
        themeBtn.textContent = "☀️ Light Mode";    }
});

