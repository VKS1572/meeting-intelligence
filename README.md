# Meeting Intelligence Service

A meeting intelligence backend for Hintro, implementing authenticated meeting storage, transcript analysis, AI-powered insights, action item tracking, overdue detection, and Slack reminder delivery.

## Features

- JWT authentication
- Meeting create/list/get
- AI-powered meeting analysis with transcript grounding and citations
- Action item creation, status updates, filtering, and overdue detection
- Scheduled reminder job using Slack webhook
- Request tracing and structured responses
- Swagger API documentation

## Setup

1. Install dependencies

```bash
npm install
```

2. Create a `.env` file from `.env.example` and set values

3. Start the service

```bash
npm run dev
```

## Environment Variables

- `PORT` - Server port (default `4000`)
- `MONGO_URI` - MongoDB connection string
- `JWT_SECRET` - JWT signing secret
- `OPENAI_API_KEY` - OpenAI API key for meeting analysis
- `OPENAI_MODEL` - OpenAI model to use (default `gpt-4o-mini`)
- `SLACK_WEBHOOK_URL` - Slack webhook URL for reminders
- `CANDIDATE_NAME` - Candidate name for evaluation endpoint
- `CANDIDATE_EMAIL` - Candidate email for evaluation endpoint
- `REPOSITORY_URL` - Public repository URL for evaluation endpoint
- `DEPLOYED_URL` - Deployed URL for evaluation endpoint

## API Endpoints

- `GET /health`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/meetings`
- `GET /api/meetings`
- `GET /api/meetings/:id`
- `POST /api/meetings/:id/analyze`
- `POST /api/action-items`
- `PATCH /api/action-items/:id/status`
- `GET /api/action-items`
- `GET /api/action-items/overdue`
- `GET /api/evaluation`
- `GET /api-docs`

## Swagger

API docs are available at `http://localhost:4000/api-docs`.

## Testing

```bash
npm test
```
