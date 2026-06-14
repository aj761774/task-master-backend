# Task Master Backend

Task Master is a lightweight, robust, and highly optimized Express-based backend API for managing projects and tasks/tickets. It features secure JWT authentication, PostgreSQL database integration with PostgreSQL client pooling, and optimized pagination and search queries.

---

## 🚀 Key Features

- **User Authentication**: Secure registration and login using JWT (JSON Web Tokens) and password hashing with `bcrypt`.
- **Project Management**: CRUD operations to manage projects tied to specific authenticated users.
- **Ticket/Task Management**: Highly optimized paginated retrieval and case-insensitive search for tickets within projects.
- **Database Pooling**: Uses connection pooling via `pg` to communicate efficiently with PostgreSQL database instances (e.g., Neon.tech).
- **Graceful Error Handling**: Complete with descriptive standard English responses.

---

## 🛠️ Technology Stack

- **Runtime Environment**: Node.js
- **Web Framework**: Express (v5.x)
- **Database**: PostgreSQL (via `pg`)
- **Authentication**: JSON Web Token (`jsonwebtoken`)
- **Security**: Password hashing with `bcrypt`
- **Environment Config**: `dotenv`

---

## 📁 Project Structure

```text
task-master/
├── config/
│   └── db.js                 # PostgreSQL connection pool configuration
├── controllers/
│   ├── projectController.js  # Project business logic
│   ├── ticketsController.js  # Ticket business logic (pagination & search)
│   └── userController.js     # User authentication & profile logic
├── middleware/
│   └── authMiddleware.js     # JWT protection guard middleware
├── routes/
│   ├── projectRoutes.js      # Project route handlers
│   ├── ticketRoutes.js       # Ticket route handlers
│   └── userRoutes.js         # Authentication route handlers
├── server.js                 # Main server entry point
├── setupAuthDB.js            # Initial setup script for the 'users' table
├── setupProjectDB.js         # Initial setup script for the 'projects' table
└── setupTicketDB.js          # Initial setup script for the 'tickets' table
```

---

## ⚙️ Getting Started

### Prerequisites

- Node.js installed on your machine.
- A PostgreSQL database instance (local or hosted, e.g., on Neon.tech).

### Installation

1. **Clone the repository** (or copy to your workspace):
   ```bash
   git clone <repository-url>
   cd task-master
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure environment variables**:
   Create a `.env` file in the root directory and add the following keys:
   ```env
   PORT=4000
   DATABASE_URL=your_postgresql_connection_string
   JWT_SECRET=your_jwt_signing_secret
   ```

4. **Initialize the Database tables**:
   Run the database setup scripts sequentially to build your tables:
   ```bash
   node setupAuthDB.js
   node setupProjectDB.js
   node setupTicketDB.js
   ```

---

## 🏃 Running the Application

### Development Mode

Run the server with automatic reload on code changes:
```bash
npm run dev
```

### Production Mode

Run the server directly:
```bash
npm start
```

The server will start listening on the port configured in `.env` (default is `4000`).

---

## 🔌 API Endpoints

### Users & Auth (`/api/users`)
| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| **POST** | `/register` | Register a new user | No |
| **POST** | `/login` | Authenticate user & receive JWT token | No |
| **GET** | `/profile` | Retrieve the authenticated user's profile | **Yes (Bearer Token)** |

### Projects (`/api/projects`)
| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| **POST** | `/` | Create a new project | **Yes (Bearer Token)** |
| **GET** | `/` | Fetch all projects created by the logged-in user | **Yes (Bearer Token)** |

### Tickets (`/api/tickets`)
| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| **POST** | `/` | Create a ticket in a project | **Yes (Bearer Token)** |
| **GET** | `/project/:projectId` | Fetch paginated & searchable tickets | **Yes (Bearer Token)** |

#### Ticket Fetching Query Parameters
When fetching tickets via `GET /api/tickets/project/:projectId`, you can pass:
- `page` (Number, default: `1`): The page number.
- `limit` (Number, default: `10`): Number of tickets to fetch per page.
- `search` (String, optional): Search term for filtering tickets by title (case-insensitive).

---

## 🔒 Security & Middleware

- **Route Protection**: Private endpoints are guarded by [authMiddleware.js](file:///Users/qwerty/Desktop/backend-projects/task-master/middleware/authMiddleware.js). It expects a JWT passed via the `Authorization` header using the `Bearer <token>` format.
- **Hashing**: User passwords are encrypted with a salt factor of 10 prior to database storage.
