function addTask() {
  const title = document.getElementById("taskTitle").value.trim();
  const desc = document.getElementById("taskDesc").value.trim();
  if (title === "" || desc === "") return;

  const li = document.createElement("li");
  li.innerHTML = `
    <div class="task-text">
      <h3>${title}</h3>
      <p>${desc}</p>
    </div>
    <div class="buttons">
      <button onclick="toggleComplete(this)">✓</button>
      <button onclick="deleteTask(this)">✗</button>
    </div>
  `;
  document.getElementById("taskList").appendChild(li);

  document.getElementById("taskTitle").value = "";
  document.getElementById("taskDesc").value = "";
}

function deleteTask(button) {
  button.closest("li").remove();
}

function toggleComplete(button) {
  const li = button.closest("li");
  li.classList.toggle("completed");
}
