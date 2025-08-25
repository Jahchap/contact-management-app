# Contact Management Frontend

## 1. Overview
This is the **React frontend** for the Contact Management Application.  
It implements authentication (JWT), role-based access, and a full-featured UI for managing contacts (authentication, contact CRUD, pagination, search, sorting, and photo uploads).
The development was done with Vite utilizing its fast Hot Module Replacement (HMR).

**Key technologies:**
- React 19
- React Router v7
- Axios
- TailwindCSS + custom CSS
- Headless UI (for modal dialogs)
- React Toastify (notifications)
- Vite for development

---

## 2. Project Structure
<pre>
frontend/
│── src/
│ ├── main.jsx # Entry point, ReactDOM render, routes
│ ├── App.jsx # Root layout, header, navigation
│ ├── styles.css # Global + Tailwind styles
│ │
│ ├── utils/ # Helpers
│ │ ├── index.js
│ │ └── helpers.js # API base URL, image URL, placeholders
│ │
│ ├── state/
│ │ └── AuthContext.jsx # Context for auth state + Axios instance
│ │
│ ├── pages/ # Route-level pages
│ │ ├── Contacts.jsx
│ │ ├── Login.jsx
│ │ └── Register.jsx
│ │
│ └── components/ # Reusable UI
│   ├── BaseModal.jsx
│   ├── ContactForm.jsx
│   ├── ContactTable.jsx
│   ├── LoadingSpinner.jsx
│   ├── PasswordInput.jsx
│   ├── ProtectedRoute.jsx
│   └── Row.jsx
│
├── .env.example
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── README.md
├── vite.config.js
└── Dockerfile
</pre>


---

## 3. Authentication Flow
- `AuthContext.jsx` manages token & user state.
- Stores token + user in `localStorage`.
- Axios instance injects `Authorization: Bearer <token>`.
- Handles automatic logout on `401` errors.
- Provides:
  - `login(email, password)`
  - `register(name, email, password)`
  - `logout()`
  - `api` (preconfigured Axios instance)

`ProtectedRoute.jsx` ensures only authenticated users access protected routes.

---

## 4. Components
- **BaseModal** → Wrapper around Headless UI Dialog. Used for forms & confirmation dialogs.  
- **ContactForm** → Add/edit contacts. Supports image upload + preview. Validates inputs.  
- **ContactTable** → Displays paginated contacts. Integrates Row for each entry.  
- **Row** → Renders a contact row with actions.  
- **PasswordInput** → Togglable password visibility.  
- **LoadingSpinner** → Small spinner for buttons/loadings states.  

---

## 5. Pages
- **Login** → User login form with toast feedback.  
- **Register** → New account creation.  
- **Contacts** → Main app page:  
  - Adds new contact (`ContactForm`)  
  - Displays contacts (`ContactTable`)  
  - Pagination + sorting + searching  
  - Calls backend API with query params  

---

## 6. API Usage
All API calls go through the `api` Axios instance in `AuthContext.jsx`.

**Authentication:**
- `POST /auth/login` → Get token + user
- `POST /auth/register` → Create account

**Contacts:**
- `GET /contacts?limit=10&offset=0&search=...&sortBy=createdAt&order=DESC`
- `POST /contacts` → Add contact (FormData)
- `PUT /contacts/:id` → Update
- `DELETE /contacts/:id` → Delete

Images are uploaded as `multipart/form-data`, previewed with `URL.createObjectURL`.

---

## 7. Styling
- TailwindCSS used via Vite plugin.  
- Custom styles in `styles.css` for layout (cards, forms, tables, modals).  
- Dark UI theme by default.  

---

## 8. Environment Variables
**Copy the content of `env.example` to `.env` and replace with suitable variables:**
<br />
`env.example`: 
<br />
```VITE_API_BASE=http://localhost:3000```
---

## 10. Run in development
**Open a terminal in the root folder `(frontend folder)` and run the following command**
<br />
```npm run dev``` 
<br />
The development application runs on `http://localhost:5173`

---

## 11. Build for production
**Open a terminal in the root folder `(frontend folder)` and run the following command**
```npm run build```

---

## 12. Build
**Open a terminal in the root folder `(frontend folder)` and run the following command**
```npm run preview```

---

## 13. Docker Support
**Dockerfile for containerized frontend:**
<br />
`Dockerfile`
<br />
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm ci || npm i
COPY . .
EXPOSE 5173
CMD ["npm","run","dev","--","--host","0.0.0.0"]
```

---

## 14. Run with Docker
**Open a terminal in the root folder `(frontend folder)` and run the following command**
<br />
```docker build -t contact-frontend .```
<br />
```docker run -p 5173:5173 contact-frontend```

---

## 15. Run with Docker Compose
To use Docker compose instead, skip step 14 above and see the `README.md` in the base directory containing the backend application as well.

---