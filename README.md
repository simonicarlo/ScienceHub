# ScienceHub

A full-stack application with a Spring Boot backend and Angular frontend.

## Prerequisites

- **Java 25** - Required for the backend
- **Node.js 24** - Required for the frontend (run `nvm use` to switch automatically)
- **npm** - Comes with Node.js

## Project Structure

```
ScienceHub/
├── .nvmrc              # Pins Node.js version to 24
├── backend/            # Spring Boot API (Java)
│   ├── mvnw            # Maven wrapper
│   ├── pom.xml         # Maven dependencies
│   └── src/
└── frontend/           # Angular UI (TypeScript)
    ├── package.json    # npm dependencies
    ├── proxy.conf.json # Dev proxy config
    └── src/
```

---

## Development

### Backend (Spring Boot)

```bash
cd backend
./mvnw spring-boot:run
```

Starts the API server on `http://localhost:8080`.

**Available endpoints:**
- `http://localhost:8080/hello` - Hello World endpoint
- `http://localhost:8080/docs` - Swagger UI (API documentation)
- `http://localhost:8080/api-docs` - OpenAPI JSON spec
- `http://localhost:8080/actuator/health` - Health check

### Frontend (Angular)

```bash
cd frontend
npm install     # First time only
npm start       # Start dev server
```

Starts the Angular dev server on `http://localhost:4200` with hot reload.

API calls to `/api/*` are automatically proxied to the backend at `http://localhost:8080`.

---

## Frontend npm Scripts

| Script | Command | Description |
|--------|---------|-------------|
| `npm start` | `ng serve` | Start dev server on port 4200 with hot reload |
| `npm run start:proxy` | `ng serve --proxy-config proxy.conf.json` | Start dev server with explicit proxy config |
| `npm run build` | `ng build` | Build for development (output in `dist/`) |
| `npm run build:prod` | `ng build --configuration production --output-path ../backend/src/main/resources/static` | Build for production and copy to backend's static folder |
| `npm run watch` | `ng build --watch --configuration development` | Build and watch for changes |
| `npm test` | `ng test` | Run unit tests with Vitest |
| `npm run ng` | `ng` | Run Angular CLI commands directly |

---

## Backend Maven Commands

| Command | Description |
|---------|-------------|
| `./mvnw spring-boot:run` | Run the application in development mode |
| `./mvnw test` | Run unit tests |
| `./mvnw clean package` | Build a deployable WAR file |
| `./mvnw clean` | Clean build artifacts |

---

## Production Build

### Option 1: Bundled Deployment (Single WAR)

Build the frontend and bundle it into the Spring Boot WAR:

```bash
# Build frontend to backend's static folder
cd frontend
npm run build:prod

# Build the WAR with embedded frontend
cd ../backend
./mvnw clean package
```

The WAR file in `backend/target/` will serve both the API and the Angular app.

### Option 2: Separate Deployment

Deploy frontend and backend separately:

```bash
# Frontend: Build and deploy to CDN/static hosting
cd frontend
npm run build
# Deploy contents of dist/sciencehub-ui/ to your hosting

# Backend: Build and deploy WAR
cd backend
./mvnw clean package
# Deploy target/ScienceHub-0.0.1-SNAPSHOT.war to your server
```

---

## Configuration

- **Backend config:** `backend/src/main/resources/application.properties`
- **Dev profile:** `backend/src/main/resources/application-dev.properties`
- **Prod profile:** `backend/src/main/resources/application-prod.properties`
- **Frontend proxy:** `frontend/proxy.conf.json`

---

## Useful Links

- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [Angular Documentation](https://angular.dev)
