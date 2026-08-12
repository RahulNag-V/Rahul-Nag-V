# Chapter 15: Backend Design

The backend is built using **FastAPI**, a modern Python web framework.

### Architecture
- **Routes**: Define the HTTP API endpoints (`/api/traffic`, `/api/analyze`).
- **Services**: Encapsulate the core business logic (e.g., `AnalysisService`, `StatisticsService`).
- **Schemas**: Utilize Pydantic V2 to rigorously validate request and response data types.
- **Repositories**: Abstract the database SQLAlchemy queries away from the business logic.

This design ensures the backend is highly scalable, easily testable, and automatically provides a Swagger UI for API documentation.
