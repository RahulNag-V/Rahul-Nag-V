# Backend Viva Questions

**Q: Why FastAPI?**
A: It is a modern, high-performance web framework for Python based on standard Python type hints, offering excellent asynchronous support and automatic API documentation (Swagger).

**Q: What is REST?**
A: Representational State Transfer. An architectural style for designing networked applications, using standard HTTP methods (GET, POST, PATCH).

**Q: What is an API?**
A: Application Programming Interface. A set of rules allowing different software entities (like our React frontend and Python backend) to communicate.

**Q: What is dependency injection?**
A: A design pattern where a component receives its dependencies from an external source rather than creating them itself (e.g., injecting the database session into route handlers in FastAPI).

**Q: Why separate routes and services?**
A: Separation of concerns. Routes handle HTTP logic (requests/responses), while Services handle core business logic, making the code testable and modular.

**Q: Why use Pydantic?**
A: For rigorous data validation and settings management. It guarantees that the data received from the API perfectly matches expected schemas.

**Q: How does PCAP upload work?**
A: The frontend sends a `multipart/form-data` POST request. FastAPI receives the file, saves it temporarily, and triggers the `analyze_pcap` pipeline.

**Q: How does the backend communicate with the ML engine?**
A: Through direct Python module imports. The backend instantiates the `Predictor` class, passing the flow dictionaries directly to the model loaded via `joblib`.
