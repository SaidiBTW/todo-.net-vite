# Todo App System

A modern Todo application built with an ASP.NET Core Web API backend and a React frontend.

## 🚀 Architecture Overview

### Backend (ASP.NET Core)
- **Pattern:** Clean Architecture / Feature-based structure.
- **Technologies:** MediatR, AutoMapper, Azure Cosmos DB (mocked with in-memory repository), Newtonsoft.Json.
- **Rules:**
  - Thin Controllers (injecting only `IMediator` and `IMapper`).
  - Handlers encapsulate business logic and data access.
  - Feature-based folder structure (`Features/Todos/`).

### Frontend (React + Vite)
- **Technologies:** TypeScript, Fluent UI, Axios.
- **Structure:**
  - `pages/`: Route-level screen composition.
  - `components/`: Reusable, project-wide UI components.
  - `features/`: Domain-specific logic, API calls, and components.
- **Rules:** Adheres to `verbatimModuleSyntax` for clean type-only imports.

---

## 🛠️ Getting Started

### Prerequisites
- [.NET 9 SDK](https://dotnet.microsoft.com/download/dotnet/9.0)
- [Node.js](https://nodejs.org/) (v20+)
- [npm](https://www.npmjs.com/)

### 1. Run the Backend
```bash
cd backend
dotnet restore
dotnet run
```
The API will be available at `http://localhost:5000` (or `http://localhost:5001` for HTTPS).

### 2. Run the Frontend
```bash
cd frontend
npm install
npm run dev
```
The application will be available at `http://localhost:5173`.

---

## 📂 Project Structure

```text
.
├── backend/                # ASP.NET Core Web API
│   ├── Features/           # Domain features
│   │   └── Todos/          # Todo domain (DTOs, Handlers, Models, Controller)
│   ├── Program.cs          # Dependency Injection and middleware
│   └── TodoApi.csproj      # Project dependencies
├── frontend/               # React Application
│   ├── src/
│   │   ├── components/     # Shared UI (Fluent UI)
│   │   ├── features/       # Todo feature logic
│   │   └── pages/          # Application screens
│   └── package.json        # Frontend dependencies
└── README.md               # You are here
```

## 🔧 Troubleshooting

### AutoMapper Versioning
If you encounter `MissingMethodException`, ensure `AutoMapper` and `AutoMapper.Extensions.Microsoft.DependencyInjection` are both aligned to version `12.0.1` in the `.csproj` file.

### CORS
The backend is configured to allow all origins (`AllowAll` policy) in `Program.cs` for local development. Adjust this for production environments.
