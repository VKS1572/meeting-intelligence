# Technical Decisions

## Database Choice
- Chosen: MongoDB via Mongoose
- Why: Flexible schema for transcript segments and analysis objects, easy iteration for a rapid backend implementation.
- Alternatives: PostgreSQL for relational action item tracking, SQLite for simpler local setup.
- Trade-offs: MongoDB is schemaless and more flexible, but it requires careful schema design for data integrity.

## Authentication Strategy
- Chosen: JWT authentication
- Why: Stateless, simple to integrate with Express, and fits API-first backend architecture.
- Alternatives: Session-based auth, OAuth.
- Trade-offs: JWT handles stateless access cleanly, but token revocation is more complex.
