# Project Description
This is an advanced To-Do application built using React.
The app allows users to add, edit, delete, and manage tasks, with features like filtering, searching, and marking tasks as completed.
It uses localStorage to persist data, so tasks remain even after refreshing the browser.

# Features Implemented
- Add new tasks with a title and optional description
- Edit existing tasks (update title and description)
- Delete tasks individually
- Mark tasks as completed
- Filter tasks by All, Completed, Pending
- Search tasks by title
- Responsive UI with Tailwind CSS
- Navigation between pages using React Router

# Project Structure 
  /src
/components
Header.jsx # App header
Navbar.jsx # Navigation bar
TodoItem.jsx # Individual task component
TodoList.jsx # List of tasks with filter & search

/pages
Home.jsx # Home page with task list
AddTodo.jsx # Page to add new tasks
EditTodo.jsx # Page to edit tasks

/utils
storage.js # LocalStorage helper functions

App.css  # Styles for App component
App.jsx # Main app component with routes
index.css # Global styles
index.js # App entry point
main.jsx # React DOM rendering


