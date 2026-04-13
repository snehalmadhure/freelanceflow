# FreelanceFlow Full API Documentation

The REST API exposes resources for the FreelanceFlow platform.
Base URL: `/api`

## Authentication (`/api/auth`)
- `POST /register`: Register a new user (requires `email`, `password`, `role`, and role-specific fields).
- `POST /login`: Generate JWT token (returns `access_token`, `user`, `profile`).
- `GET /me`: Get current authenticated session details.
- `POST /logout`: Optional endpoint to invalidate token (client-side removal is primary).

## Projects (`/api/projects`)
- `GET /`: List projects (query parameters: `status`, `page`, `per_page`).
- `GET /<id>`: Get single project by ID.
- `POST /`: Client creates a new project.
- `PATCH /<id>`: Client updates project.
- `DELETE /<id>`: Client deletes project.
- `GET /categories`: List project categories.
- `GET /<id>/tasks`: List tasks grouped by project.

## Tasks (`/api/tasks`)
- `POST /`: Client creates a task within a project.
- `PATCH /assign`: Client assigns a task to a freelancer (`task_id`, `freelancer_id`).
- `GET /my`: Get tasks grouped by `status` (for both clients and freelancers).
- `GET /<id>`: Task details.
- `PATCH /<id>/accept`: Freelancer accepts a task assigned to them.
- `PATCH /<id>/reject`: Freelancer rejects a task.
- `PATCH /<id>/submit`: Freelancer submits task for review.
- `PATCH /<id>/approve`: Client approves a submitted task.
- `PATCH /<id>/revision`: Client requests revisions.

## Timelogs & Deliverables (`/api/timelogs`, `/api/deliverables`)
- `POST /timelogs`: Freelancer logs time (`task_id`, `hours`).
- `GET /timelogs/my`: Freelancer views all their logs.
- `GET /timelogs/task/<id>`: Get all logs for a specific task.
- `POST /deliverables`: Freelancer uploads work (`description`, `file_url`).
- `GET /deliverables/task/<id>`: Get deliverables for a task.

## Invoices & Payments (`/api/invoices`, `/api/payments`)
- `POST /invoices/generate/<project_id>`: Client autosums approved tasks to generate invoice.
- `GET /invoices`: List relevant invoices.
- `GET /invoices/<id>`: Get single invoice.
- `POST /payments`: Client records a payment for an invoice.
- `GET /payments/history`: Transaction history.

## Users (`/api/freelancers`, `/api/clients`)
- `GET /freelancers`: Browse directory with filters (`search`, `status`).
- `PATCH /freelancers/profile`: Update Freelancer settings.
- `PATCH /clients/profile`: Update Client settings.

## Admin (`/api/admin`)
- `GET /stats`: High-level aggregated statistics.
- `GET /users`: List all users.
- `PATCH /users/<id>/suspend`: Suspend a user.
- `GET /reports/revenue`: Time-series revenue data.

All secured routes require `Authorization: Bearer <token>` unless otherwise specified.
