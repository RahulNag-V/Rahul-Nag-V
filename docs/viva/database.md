# Database Viva Questions

**Q: Why SQLite?**
A: It is a lightweight, serverless relational database perfect for local analysis tools, requiring no separate database server setup.

**Q: Why SQLAlchemy?**
A: It is an Object-Relational Mapper (ORM) that allows us to interact with the database using Python classes instead of writing raw SQL, preventing SQL injection and simplifying queries.

**Q: What is an ORM?**
A: Object-Relational Mapping. A technique that converts data between incompatible type systems (SQL databases and Object-Oriented languages).

**Q: What is a foreign key?**
A: A field in one table that uniquely identifies a row of another table, establishing a relationship (e.g., `TrafficRecord` having `session_id`).

**Q: Why separate analysis sessions from traffic records?**
A: Normalization. A single session (the upload job) contains metadata, while it maps to thousands of individual traffic flows.

**Q: How are alerts associated with an analysis?**
A: Via a one-to-many relationship. The `SecurityAlert` table contains a foreign key pointing to `AnalysisSession.id`.

**Q: Why use indexes?**
A: To dramatically speed up database queries on columns that are frequently filtered or searched (like `session_id`).
