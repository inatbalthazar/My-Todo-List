# Todo List Application

This document outlines how our team implemented core React concepts to build a functional and maintainable Todo List application.

## 1. Component-Based Architecture
We structured the UI into small, modular components such as **SaveButton**, **AddDate**, **AddTask**, **CategoryButtons**, and **TodoCard**. This ensures the code is clean, readable, and promotes reusability across different parts of the application.

## 2. Data Flow via Props
We utilized **Props** to pass data and functions from parent components (Pages) to child components. For example, the `setDate` function is passed to the `AddDate` component and `setTaskText` to `AddTask`, allowing child components to communicate state updates back to the main application.

## 3. State Management (useState & useEffect)
The `useState` hook is used to manage the application's state, including task text, category icon, due dates, and completion status. `useEffect` is used to load saved todo items from `localStorage` upon page load.

## 4. Interactive Event Handlers
We implemented event handlers like `onChange` to capture user input in real-time and `onClick` to trigger actions such as saving, toggling completion, or deleting records.

## 5. Conditional Rendering
To improve user experience, we used **Conditional Rendering** (Ternary Operators) in the task list section. The app checks if data exists: if so, it displays the todo items with completion styling; otherwise, it shows a designated placeholder slot.

## 6. Dynamic Lists with .map()
The `.map()` function is employed to iterate through arrays and dynamically generate the todo list. We also used this method to create category selection buttons, significantly reducing code redundancy.

## 7. Forms & Tailwind CSS Styling
The application handles data through **React Forms** and is styled using **Tailwind CSS**. This approach allowed us to create a modern, responsive UI that works across various devices while keeping the styling logic integrated and efficient.# My-Todo-List
