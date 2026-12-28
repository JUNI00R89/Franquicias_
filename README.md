# Franchise Manager

Fullstack application to manage franchises, their branches, and the products and stock of each branch.

- **Backend:** ASP.NET Core 8 (Web API), Entity Framework Core 8 and SQL Server
- **Frontend:** React 19 and Vite

## Features

- Create and list franchises.
- Create and list the branches of a franchise.
- Create and list the products of a branch.
- Update the stock of a product.
- Delete a product.
- View a stock report for each franchise, broken down by branch.
- Search by name on every page.
- View a stock summary for each branch: products, total units and products to restock.

## Screenshots

**Franchises**

![Franchises page with a form, a search box and one card per franchise](docs/images/franchises.png)

**Branches**

![Branches page with one card per branch and a link to the stock report](docs/images/branches.png)

**Products and stock**

![Products page with the stock summary and the status of each product](docs/images/products.png)

**Stock report**

![Stock report with products, items to restock and total units per branch](docs/images/report.png)

## Prerequisites

| Tool | Version |
|---|---|
| [.NET SDK](https://dotnet.microsoft.com/download/dotnet/8.0) | 8.0 |
| [Node.js](https://nodejs.org) | 22.13 or later in the 22 release line, or 24 and above |
| SQL Server | LocalDB (default configuration), Express or Developer |
| `dotnet-ef` tool | 8.0.11 |

To install `dotnet-ef`:

```bash
dotnet tool install --global dotnet-ef --version 8.0.11
```

## Getting started

Clone the repository:

```bash
git clone https://github.com/JUNI00R89/Franquicias_.git
cd Franquicias_
```

The backend and the frontend run at the same time, each in its own terminal.

### 1. Backend

```bash
cd backend/FranchiseApi
dotnet restore
dotnet ef database update
dotnet run --launch-profile http
```

`dotnet ef database update` creates the `FranchiseDb` database and its tables.

- API: `http://localhost:5132`
- Swagger: `http://localhost:5132/swagger`

**If you are not using LocalDB**, change `DefaultConnection` in `backend/FranchiseApi/appsettings.json` before applying the migrations. For example, for SQL Server Express:

```json
"DefaultConnection": "Server=localhost\\SQLEXPRESS;Database=FranchiseDb;Trusted_Connection=True;TrustServerCertificate=True;"
```

### 2. Frontend

In another terminal, from the root of the repository:

```bash
cd frontend
npm install
npm run dev
```

The application is available at `http://localhost:5173`.

During development, Vite forwards `/api` requests to `http://localhost:5132`. If you change the backend port, update it in `frontend/vite.config.js` as well.

## Running with Docker

As an alternative to the steps above, Docker Compose starts the database, the API and the frontend together. It only requires [Docker](https://www.docker.com/) with Compose.

Copy the example settings and choose your own password in `.env`:

```bash
cp .env.example .env
docker compose up --build
```

- Application: `http://localhost:3000`
- Swagger: `http://localhost:5132/swagger`

The API applies the migrations when it starts, because `docker-compose.yml` sets `ApplyMigrations` to `true`. Data is kept in a volume; `docker compose down -v` stops everything and deletes it.

## Tests

The unit tests cover the services and use an in-memory SQLite database, so they do not need SQL Server. From the root of the repository:

```bash
dotnet test backend/FranchiseApi.Tests
```

## Migrations

Run these commands from `backend/FranchiseApi`.

Apply the existing migrations:

```bash
dotnet ef database update
```

Create a migration after changing the entities or the `AppDbContext`:

```bash
dotnet ef migrations add MigrationName
dotnet ef database update
```

## Endpoints

| Method | Route | Description | Responses |
|---|---|---|---|
| GET | `/api/franchises` | List franchises | 200 |
| POST | `/api/franchises` | Create a franchise | 201, 400 |
| GET | `/api/franchises/{franchiseId}/report` | Get the stock report of a franchise | 200, 404 |
| GET | `/api/franchises/{franchiseId}/branches` | List the branches of a franchise | 200, 404 |
| POST | `/api/franchises/{franchiseId}/branches` | Create a branch | 201, 400, 404 |
| GET | `/api/branches/{branchId}/products` | List the products of a branch | 200, 404 |
| POST | `/api/branches/{branchId}/products` | Create a product | 201, 400, 404 |
| PATCH | `/api/products/{id}/stock` | Update the stock of a product | 200, 400, 404 |
| DELETE | `/api/products/{id}` | Delete a product | 204, 404 |

**Validation:** names are required and limited to 100 characters. Stock cannot be negative.

Errors are returned as `ProblemDetails`, without exposing stack traces.

## Architecture

```
backend/FranchiseApi/
  Controllers/   Receive HTTP requests and return status codes
  Services/      Application logic and data access through the DbContext
  Dtos/          API input and output data, with validation rules
  Entities/      Data model: Franchise, Branch and Product
  Data/          AppDbContext, the EF Core configuration
  Migrations/    Database change history

backend/FranchiseApi.Tests/
                 Unit tests for the services

frontend/src/
  api/           HTTP client with centralized error handling
  pages/         Franchises, branches, products and stock report pages
  components/    Reusable components
  utils/         Helpers for search and stock status
```

Each request follows this path:

```
React → Controller → Service → AppDbContext → SQL Server
```

### Data model

```
Franchise 1 ── N Branch 1 ── N Product
```

### Technical decisions

- **A single project organized in layers.** It separates responsibilities without adding unnecessary complexity for three entities.
- **DTOs instead of entities.** The API controls which data it receives and exposes, independently of the database structure.
- **PATCH for stock updates.** The operation changes a single field, not the whole product.
- **Nested routes.** They reflect that a branch belongs to a franchise and a product belongs to a branch.
