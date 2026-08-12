# Frontend Viva Questions

**Q: Why React?**
A: A robust JavaScript library for building component-based, interactive user interfaces efficiently using a virtual DOM.

**Q: Why Vite?**
A: It is a modern, blazing-fast build tool and development server that provides instant server start and hot module replacement.

**Q: Why Tailwind CSS?**
A: A utility-first CSS framework that allows rapid UI styling directly within JSX without writing custom CSS files.

**Q: How does React communicate with FastAPI?**
A: Via asynchronous HTTP requests using the Axios library.

**Q: What is Axios?**
A: A promise-based HTTP client for the browser, providing cleaner syntax and automatic JSON transformation compared to the native `fetch` API.

**Q: How is pagination implemented?**
A: The frontend tracks `page` and `limit` state variables, passing them as query parameters to the backend, which utilizes SQL `LIMIT` and `OFFSET` to return a small subset of records.

**Q: How are loading and error states handled?**
A: React hooks track `loading` and `error` state variables. If `loading` is true, a spinner is rendered. If `error` exists, an alert banner is shown instead of crashing.

**Q: How does the dashboard obtain its data?**
A: By calling the `/api/dashboard` endpoint on component mount via the `useDashboard` custom hook.
