# Chapter 16: Frontend Design

The frontend is a Single Page Application (SPA) built with **React** and **Vite**.

### Styling and Components
- **Tailwind CSS** provides utility-first styling for a clean, modern, dark-mode compatible interface.
- **Recharts** is used to render interactive data visualizations on the dashboard.

### State Management & API
Custom React hooks (`useDashboard`, `useTraffic`) manage component state and side effects. They utilize the **Axios** library to perform asynchronous REST calls to the FastAPI backend. Error handling is built-in to catch network failures gracefully and display appropriate empty states without crashing.
