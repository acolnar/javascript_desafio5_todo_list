        const taskList = document.getElementById('taskList')
        const totalTasks = document.getElementById('totalTasks')
        const completedTasks = document.getElementById('completedTasks')
        const taskInput = document.getElementById('taskInput')
        const addTaskButton = document.getElementById('addTaskButton')

        const tasks = [
            {id: 1, description: 'Lavar ropa',completed: false},
            {id: 2, description: 'Cocinar',completed: false},
            {id: 3, description: 'Estudiar',completed: false}
        ]

        function renderTasks(){
            taskList.innerHTML = '';
            tasks.forEach(task =>{
                const li = document.createElement('li');

                const checkbox = document.createElement('input');
                checkbox.type = 'checkbox';
                checkbox.checked = task.completed;
                checkbox.addEventListener('change',() => {
                    task.completed = checkbox.checked;
                    renderTasks();
                });

                const span = document.createElement('span');
                span.textContent = task.description;
                if (task.completed){
                    span.classList.add('completed');
                }

                const deleteBtn = document.createElement('button');
                deleteBtn.textContent = 'Eliminar';
                deleteBtn.addEventListener('click', () => {
                    const idx = tasks.findIndex(t => t.id === task.id);
                    if (idx > -1) tasks.splice(idx, 1);
                    renderTasks();
                });

                li.appendChild(checkbox);
                li.appendChild(span);
                li.appendChild(deleteBtn);
                taskList.appendChild(li);
            });

            totalTasks.textContent = tasks.length;
            completedTasks.textContent = tasks.filter(t => t.completed).length
        }

        addTaskButton.addEventListener('click', () => {
            const desc = taskInput.value.trim();
            if (!desc) return;
            tasks.push({
                id: Date.now(),
                description: desc,
                completed:false
            });
            taskInput.value = '';
            renderTasks();
        });

        renderTasks();