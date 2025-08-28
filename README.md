# Contact Management Dockerized Fullstack Application

This project uses **Docker Compose** to run a **Postgres** database, a backend service **(NestJS)**, and a frontend service **(React)** in a single development environment.

---

## 1. Project Structure
The repository is organized as follows:
<pre>
contact-management-app/
├── backend/              # Backend service source code
├── frontend/             # Frontend service source code
├── README.md
├── .gitignore
├── .env.example          # sample .env file
└── docker-compose.yaml   # docker config file
</pre>

- The **backend** lives in the `./backend` folder (one level down).  
- The **frontend** lives in the `./frontend` folder (one level down).  

---

## 2. Services

- **db**: PostgreSQL 16 with persistent storage and health checks  
- **backend**: Custom backend application (built from `./backend`)  
- **frontend**: Custom frontend application (built from `./frontend`)  

---

## 3. Getting Started

### 1. Prerequisites
To proceed, ensure Docker has been installed:
- [Docker](https://docs.docker.com/get-docker/)  
- [Docker Compose](https://docs.docker.com/compose/install/)  

### 2. Environment Variables
Create a `.env` file in the project root, copy the content of the `.env.example` into it and input the actual values for the variables. At minimum, include the following variables (adjust as needed):

```env
POSTGRES_USER=the_username
POSTGRES_PASSWORD=the_password
POSTGRES_DB=the_database
```

#### **NB**: The backend and frontend require additional environment variables. See their respective `README.md` files for further instructions.

### 3. Build and Run
* Start all services with:
```bash
$ docker compose up --build
```

* Run in detached mode:
```bash
$ docker compose up -d --build
```

* Stop services:
```bash
$ docker compose down
```

---

## 4. Service Endpoints

* Postgres Database → `localhost:5432`

* Backend API → `http://localhost:3000`

* Frontend App → `http://localhost:5173`

---

## 5. Volumes

- `db_data`: Persists PostgreSQL data

- `uploads`: Stores backend upload files (mounted from `./backend/uploads`)

---

## 6. Development Notes

- Source code changes in `./backend` and `./frontend` are mounted into containers for hot reloading.

- Node.js node_modules is containerized to avoid conflicts with the host machine.

- The database will remain persistent across container restarts unless the volume is removed:
```bash
$ docker volume rm <project_name>_db_data
```

---

## 7. Healthchecks

- The db service uses `pg_isready` to ensure the database is up before starting dependent services.

- The `backend` will only start once the database is healthy.

- The `frontend` waits for the backend.

---

## 8. Cleanup

To stop and remove all containers, networks, and volumes:
```bash
$ docker compose down -v
```

---

## 9. Additional Notes

- If updates made to dependencies inside backend or frontend, may require rebuild without cache:
```bash
$ docker compose build --no-cache
```

- Check logs for debugging:
```bash
$ docker compose logs -f backend
$ docker compose logs -f frontend
$ docker compose logs -f db
```

---

## 10. Summary

This setup provides a fully containerized development stack with a Postgres database, backend, and frontend. The backend and frontend each live in their own folder one level down from the project root. Simply configure the `.env` file and run docker compose up to spin the services up!
