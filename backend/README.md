# Contact Management Frontend

## 1. Overview
This is the **NestJS backend api** for the Contact Management Application.  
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
## Project setup

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```
