// Get tasks from localStorage
export const getTasks = () => {
  const tasks = localStorage.getItem("tasks");
  return tasks ? JSON.parse(tasks) : []; // start with empty array instead of sample tasks
};

// Save tasks to localStorage
export const saveTasks = (tasks) => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
};

// Add a new task with numeric ID
export const addTask = (task) => {
  const tasks = getTasks();
  const newTask = {
    id: tasks.length ? tasks[tasks.length - 1].id + 1 : 1,
    completed: false,
    ...task,
  };
  tasks.push(newTask);
  saveTasks(tasks);
};

// Update an existing task by id
export const updateTask = (updatedTask) => {
  const tasks = getTasks().map((task) =>
    task.id === updatedTask.id ? updatedTask : task
  );
  saveTasks(tasks);
};

// Delete a task by id
export const deleteTask = (id) => {
  const tasks = getTasks().filter((task) => task.id !== id);
  saveTasks(tasks);
};
