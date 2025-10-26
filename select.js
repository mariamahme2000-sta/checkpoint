document.addEventListener('DOMContentLoaded', () => {
            // 1. Sidebar Navigation Control
            const navButtons = document.querySelectorAll('.nav-btn');
            const taskContents = document.querySelectorAll('.task-content');

            navButtons.forEach(button => {
                button.addEventListener('click', () => {
                    const targetId = button.getAttribute('data-target');

                    // Remove active state from all buttons
                    navButtons.forEach(btn => btn.classList.remove('active'));
                    button.classList.add('active');

                    // Hide all content sections
                    taskContents.forEach(content => content.classList.add('hidden'));

                    const targetContent = document.getElementById(targetId);
                    if (targetContent) {
                        targetContent.classList.remove('hidden');
                    }
                });
            });

            // 2. Task Form Modal Control (Dialog)
            const dialog = document.getElementById('task-form-dialog');
            const openFormButtons = document.querySelectorAll('.add-task-btn');
            const cancelFormBtn = document.getElementById('cancel-form-btn');
            const taskForm = document.getElementById('task-form');
            
            // Variable to store the currently active task list container
            let activeTaskList = document.getElementById('my-day-content').querySelector('.task-list'); 

            // MODIFIED: Update function to identify the current active list
            openFormButtons.forEach(btn => {
                btn.addEventListener('click', (e) => {
                    // Find the task-list element within the section containing the clicked button
                    const taskSection = e.target.closest('.task-content');
                    activeTaskList = taskSection ? taskSection.querySelector('.task-list') : null;
                    dialog.showModal();
                });
            });

            cancelFormBtn.addEventListener('click', () => {
                dialog.close();
                taskForm.reset();
            });

            // 3. Form Submission and Task Creation
            taskForm.addEventListener('submit', (e) => {
                e.preventDefault();

                const taskData = {
                    name: document.getElementById('task-name').value,
                    description: document.getElementById('task-description').value,
                    priority: document.getElementById('task-priority').value,
                    status: document.getElementById('task-status').value,
                    date: document.getElementById('task-date').value,
                    tags: document.getElementById('task-tags').value,
                };

                if (activeTaskList) {
                    createNewTaskCard(taskData, activeTaskList);
                    // Remove the "No tasks yet" message if it exists
                    if (activeTaskList.textContent.includes('No tasks yet')) {
                        activeTaskList.innerHTML = ''; 
                    }
                } else {
                    console.error("No active task list found to add the task.");
                }
                
                dialog.close();
                taskForm.reset();
            });

            // Function responsible for creating the task HTML element
            function createNewTaskCard(data, listContainer) {
                const card = document.createElement('div');
                card.classList.add('task-card');
                // Use the priority and status as CSS classes for styling
                card.classList.add(data.status); 
                card.classList.add(data.priority); 

                card.innerHTML = `
                    <div class="task-header">
                        <span class="task-name">${data.name}</span>
                        <span class="task-priority">${data.priority.toUpperCase()}</span>
                    </div>
                    <p class="task-description">${data.description || 'No description.'}</p>
                    <div class="task-meta">
                         ${data.date ? `<small>Due: ${data.date}</small>` : ''}
                    </div>
                    <div class="task-actions">
                         <button class="toggle-status-btn">${data.status === 'to-do' ? 'Complete' : 'Re-open'}</button>
                         <button class="delete-btn">Delete</button>
                    </div>
                `;

                listContainer.appendChild(card);
                
                // Add event listeners for the new card buttons
                card.querySelector('.delete-btn').addEventListener('click', () => {
                    card.remove();
                });
                
                card.querySelector('.toggle-status-btn').addEventListener('click', (e) => {
                     const isDone = card.classList.contains('done');
                     card.classList.toggle('to-do', isDone);
                     card.classList.toggle('done', !isDone);
                     e.target.textContent = isDone ? 'Complete' : 'Re-open';
                });
            }
        });