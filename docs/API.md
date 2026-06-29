# API Documentation

The backend exposes a REST API via FastAPI. Full interactive documentation is available at `http://localhost:8000/docs` (Swagger UI).

## Endpoints Overview

### Auth
- `POST /api/auth/register`: Register a new user.
- `POST /api/auth/login`: Authenticate and obtain JWT.
- `GET /api/auth/me`: Get current user details.
- `POST /api/auth/refresh`: Refresh JWT.

### Predict
- `POST /api/predict`: Upload an image (multipart/form-data) to get a prediction.
- `POST /api/predict/weather-risk`: Submit weather data to assess disease risk.

### History
- `GET /api/history`: Get paginated prediction history.
- `DELETE /api/history/{id}`: Delete a specific history record.

### Analytics & Admin
- `GET /api/analytics/summary`: Get top-level stats.
- `GET /api/admin/users`: List all users (Admin only).
- `GET /api/reports/export`: Export history to CSV.
