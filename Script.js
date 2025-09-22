
    const taskInput = document.getElementById("taskInput");
    const addBtn = document.getElementById("addBtn");
    const taskList = document.getElementById("taskList");

    // Add task
    addBtn.addEventListener("click", () => {
      const taskText = taskInput.value.trim();
      if (taskText === "") return;

      const li = document.createElement("li");

      // Task text
      const span = document.createElement("span");
      span.textContent = taskText;
      li.appendChild(span);

      // Buttons group
      const btnGroup = document.createElement("div");
      btnGroup.classList.add("btn-group");

      // Done button
      const doneBtn = document.createElement("button");
      doneBtn.textContent = "Done";
      doneBtn.classList.add("done-btn");
      doneBtn.addEventListener("click", () => {
        li.classList.toggle("completed");
      });

      // Delete button
      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Delete";
      deleteBtn.classList.add("delete-btn");
      deleteBtn.addEventListener("click", () => {
        li.remove();
      });

      btnGroup.appendChild(doneBtn);
      btnGroup.appendChild(deleteBtn);
      li.appendChild(btnGroup);

      taskList.appendChild(li);
      taskInput.value = "";
    });
