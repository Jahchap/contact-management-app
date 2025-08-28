# Contact Management Backend

## 1. Overview
This is the **NestJS Backend API** for the Contact Management Application.  
It implements authentication (JWT), role-based access, and a full-featured API for managing contacts (authentication, contact CRUD, pagination, search, sorting, and photo uploads).
The development was done with NestJS which provides a modular structure using modules. Each module is a cohesive block of code concerned with a specific feature or functionality making it easier to manage, scale, and isolate features or sets of related features.

---

## 2. Tech Stack
- **Framework:** [Nest.js](https://nestjs.com/)  
- **Database:** [PostgreSQL](https://www.postgresql.org/) + [TypeORM](https://typeorm.io/)  
- **Authentication:** JWT (JSON Web Tokens) + role-based access (User, Admin)  
- **File Uploads:** Multer (local/S3 support)  
- **Email Notification:** Simple SMTP Email features  
- **CSV Download:** File download for contacts  

---

## 3. Project setup

### Setup Instructions

### 1. Clone the repository
```bash
$ git clone https://github.com/Jahchap/contact-management-app.git
cd contact-management-app
```

2. Install dependencies
```bash
$ npm install
```

### 3. Configure Environment Variables
Create a `.env` file and copy the content of `env.example` into it. Then put the actual values for the Variables.

### 4. Database
#### A. Run Database Migrations
Start PostgreSQL server, create the database if not created already and run migration.
```bash
# migration
$ npm run migration:run
```

(Optional) If there is any need to generate migration, run the following. Again, this is optional.
```bash
# Generate migration
$ npm run migration:generate --name=MigrationName

# On windows machine (Generate migration)
$ npm run win:migration:generate --name=MigrationName
```
#### B. Seed database
Seed the database if needed as this step is optional. This creates two users with `user` and `admin` roles respectively.
The credentials for the created users will be logged in the terminal.
This uses the seed module which is separate from the application module to create users. The admin credentials can be used to view all contacts in the frontend. Again, this step is optional.
```bash
# Seed the database
$ npm run seed
```

### 5. Compile and run the project
```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```
Server should be running at [http://localhost:3000](http://localhost:3000) or at the port provided in the `.env` file

---

## 4. Project Structure
<pre>
backend/
 ├── uploads/            # Uploaded profile photos
 ├── db/
 │   └── migrations/     # TypeORM migrations
 ├── src/
 │   ├── auth/           # Authentication (JWT, Guards, Roles)
 │   ├── config/         # TypeORM Configuration
 │   ├── contacts/       # Contacts module
 │   ├── users/          # Users module
 │   ├── mail/           # Mail module
 │   ├── common/         # DTOs, interceptors, filters
 │   ├── seed/           # Seed module for data population
 │   ├── main.ts         # Entry point
 │   └── app.module.ts   # Root module
 ├── Dockerfile
 ├── REAMDME.md
 ├── package.json
 ├── package-lock.json
 ├── nest-cli.json
 ├── tsconfig.json
 ├── .env.example
 └── .gitignore
</pre>

---

## 5. Authentication & Authorization
JWT required for all /contacts and /users endpoints.

* Include token in headers:
```makefile
Authorization: Bearer <token>
```
* Roles

`user`: can manage own contacts

`admin`: can manage all contacts

---

## 6. API Documentation

### 1. Auth
#### Register
```http
POST /auth/register
```

- Request

```json
# json
{
    "name": "Jane Michaels",
    "email": "jane@example.com",
    "password": "Password123"
}
```

- Response (201)
```json
# json
{ 
    "success": true,
    "message": "User registered successfully",
    "data": {
        "token": "eyJhbGciOiJIUzI1NiIsIn...",
        "user": {
            "id": "157eb301-4a57-42e0-a966-66b2c8c7cc05",
            "name": "Jane Michaels",
            "email": "jane@example.com",
            "role": "user"
        }
    }
}
```

#### Login
```http
POST /auth/login
```

- Request
```json
# json
{
    "email": "jane@example.com",
    "password": "Password123"
}
```

- Response (200)
```json
# json
{ 
    "success": true,
    "message": "Login successful",
    "data": {
        "token": "eyJhbGciOiJIUzI1NiIsIn...",
        "user": {
          "id": "157eb301-4a57-42e0-a966-66b2c8c7cc05",
          "name": "Jane Michaels",
          "email": "jane@example.com",
          "role": "user"
        }
    }
}
```

### 2. Contacts
Requires JWT auth:

```makefile
Authorization: Bearer <token>
```

#### Create Contact
```http
POST /contacts
```

- Request
```table
# Form Data

Field   Type      Required    Example
-----------------------------------------------
name    string	  ✅          Alice
email   string	  ✅          alice@example.com
phone   string	  ✅          +1234567890
photo   file      ❌          profile.jpg
```

- Response (201)
```json
# json
{
    "success": true,
    "message": "Contact created successfully",
    "data": {
        "id": "e8cd12a0-17f2-4ecb-9038-b888475088b9",
        "name": "Alice",
        "email": "alice@example.com",
        "phone": "+1234567890",
        "photo": "/uploads/1756233092351-226948622.png",
        "createdAt": "2025-08-24T02:24:10.225Z",
        "updatedAt": "2025-08-24T02:24:10.225Z",
        "owner": {
            "id": "157eb301-4a57-42e0-a966-66b2c8c7cc05",
            "email": "jane@example.com"
        }
    }
}
```

#### Get All Contacts
```http
GET /contacts?search=alice&sortBy=createdAt&order=DESC&limit=10&offset=0
```

- Request
```table
# Query Params

Param     Type      Default     Description
---------------------------------------------------------------------
search    string    -           Filter by name/email
sortBy    string    createdAt   Field to sort (name, email, createdAt)
order     string    DESC        Sort order (ASC or DESC)
limit     int       10          Items per page (See take in response)
offset    int       0           Page number (See skip in response)
```

- Response (200)
```json
# json
{
    "success": true,
    "data": {
        "items": [
            {
                "id": "e8cd12a0-17f2-4ecb-9038-b888475088b9",
                "name": "Alice",
                "email": "alice@example.com",
                "phone": "+1234567890",
                "photo": "/uploads/1756233092351-226948622.png",
                "createdAt": "2025-08-24T02:24:10.225Z",
                "updatedAt": "2025-08-24T02:24:10.225Z",
                "owner": {
                    "id": "157eb301-4a57-42e0-a966-66b2c8c7cc05",
                    "email": "jane@example.com"
                    "name": "Jane Michaels",
                    "role": "user",
                    "createdAt": "2025-08-25T08:37:07.229Z"
                }
            },
            {
                "id": "e8cd12a0-17f2-4ecb-9038-b888475088b9",
                "name": "Jared",
                "email": "jared@example.com",
                "phone": "+1234543544",
                "photo": "/uploads/17562330434441-226948622.png",
                "createdAt": "2025-08-25T02:24:10.225Z",
                "updatedAt": "2025-08-25T02:24:10.225Z",
                "owner": {
                    "id": "1ert43sw-4a57-42e0-a966-66b2c8c7cc05",
                    "email": "jane@example.com"
                    "name": "Jane Michaels",
                    "role": "user",
                    "createdAt": "2025-08-24T08:37:07.229Z"
                }
            }
            
        ],
        "total": 2,
        "take": 10,
        "skip": 0
    }
}
```

#### Get Contact by ID
```http
GET /contacts/{id}
```

- Response (200)
```json
# json
{
    "success": true,
    "message": "Contact retrieved successfully",
    "data": {
        "id": "e8cd12a0-17f2-4ecb-9038-b888475088b9",
        "name": "Alice",
        "email": "alice@example.com",
        "phone": "+1234567890",
        "photo": "/uploads/1756233092351-226948622.png",
        "createdAt": "2025-08-24T02:24:10.225Z",
        "updatedAt": "2025-08-24T02:24:10.225Z",
        "owner": {
            "id": "157eb301-4a57-42e0-a966-66b2c8c7cc05",
            "email": "jane@example.com"
        }
    }
}
```


- Request
```table
# Form Data (Prefilled)

Field   Type      Required          Example
-----------------------------------------------
name    string	  ✅ (Prefilled)    Alice
email   string	  ✅ (Prefilled)    alice@example.com
phone   string	  ✅ (Prefilled)    +1234567890
photo   file      ❌ (Prefilled)    profile.jpg
```

- Response (200)
```json
# json
{
    "success": true,
    "message": "Contact updated successfully",
    "data": {
        "id": "e8cd12a0-17f2-4ecb-9038-b888475088b9",
        "name": "Alice James",
        "email": "alice.james@example.com",
        "phone": "+1234567890",
        "photo": "/uploads/1756233092351-226948622.png",
        "createdAt": "2025-08-24T02:24:10.225Z",
        "updatedAt": "2025-08-24T02:39:20.545Z",
        "owner": {
            "id": "157eb301-4a57-42e0-a966-66b2c8c7cc05",
            "email": "jane@example.com"
        }
    }
}
```

#### Delete Contact
```http
DELETE /contacts/{id}
```

- Response (200)
```json
# json
{
    "success": true,
    "message": "Contact deleted successfully"
}
```

---

## 7. Standard API Response Format
### Success
```json
# json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... }
}
```

### Error
```json
# json
{
  "success": false,
  "message": "Unauthorized",
  "statusCode": 401
}
```

---

## 8. Docker Setup (Optional)
```bash
# Build and run Docker container
$ docker-compose up --build
```
- Spins up:
Nest.js backend

#### NB: See the `README.md` file in the base directory for spinning up the frontend, backend and PostgreSQL service containers at once.
