<p align="center">
  <img src="https://img.shields.io/badge/Status-Active-success?style=for-the-badge" alt="Status" />
  <img src="https://img.shields.io/badge/License-MIT-blue?style=for-the-badge" alt="License" />
  <img src="https://img.shields.io/badge/Version-1.0.0-orange?style=for-the-badge" alt="Version" />
</p>

<h1 align="center">🎓 Kocluk</h1>

<p align="center">
  <strong>Gönüllü Akademi - Volunteer Coaching Platform</strong>
  <br />
  <i>Connecting Students with Volunteer Coaches for Educational Success</i>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Spring_Boot-4.0.0-6DB33F?style=flat-square&logo=spring-boot&logoColor=white" />
  <img src="https://img.shields.io/badge/Java-17+-ED8B00?style=flat-square&logo=openjdk&logoColor=white" />
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/Vite-5.x-646CFF?style=flat-square&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white" />
  <img src="https://img.shields.io/badge/MySQL-8.0-4479A1?style=flat-square&logo=mysql&logoColor=white" />
</p>

---

## 🎯 Project Overview

**Kocluk (Gönüllü Akademi)** is a comprehensive mentoring platform that bridges the gap between students seeking guidance and volunteer coaches willing to share their expertise. The platform enables students to connect with experienced mentors from various universities and departments, fostering an environment of collaborative learning and personal growth.

Whether you're a student looking for guidance in your academic journey or an experienced professional wanting to give back to the community, Kocluk provides the perfect ecosystem for meaningful educational relationships.

---

## 📸 Screenshots

### 🏠 Student Dashboard

<p align="center">
  <img src="docs/screenshots/student_dashboard.jpeg" width="100%" alt="Student Dashboard - Track your learning journey" />
</p>

### 🔍 Find & Connect with Coaches

<p align="center">
  <img src="docs/screenshots/find_coaches.jpeg" width="100%" alt="Browse and search coaches by university and department" />
</p>

### 👨‍🏫 Coach Dashboard & Profile Management

<p align="center">
  <img src="docs/screenshots/coach_dashboard.jpeg" width="48%" alt="Coach Dashboard" />
  <img src="docs/screenshots/coach_profile.jpeg" width="48%" alt="Coach Profile & Reviews" />
</p>

### 🛡️ Admin Control Panel

<p align="center">
  <img src="docs/screenshots/admin_dashboard.jpeg" width="100%" alt="Admin Dashboard - Platform management and analytics" />
</p>

---

## ✨ Key Features

### 👨‍🎓 For Students

- **🔍 Coach Discovery** — Browse and search coaches by university, department, name, and rating
- **📝 Guidance Requests** — Send personalized coaching requests with customizable options
- **👤 Profile Management** — Maintain detailed student profiles with educational information
- **🎯 Goal Setting** — Set and track educational goals and milestones
- **✅ Task Management** — Keep track of assigned tasks and to-do lists from your coach
- **⭐ Review System** — Rate and review coaches based on your experience
- **📊 Progress Tracking** — Monitor your learning journey and achievements

### 👨‍🏫 For Coaches

- **👥 Student Management** — Manage multiple students and track their progress
- **📨 Request Handling** — Accept or decline guidance requests from students
- **🎨 Profile Customization** — Showcase your expertise, university, department, and pricing
- **🟢 Availability Status** — Toggle availability for new students (Available/Unavailable)
- **⭐ Reputation System** — Build your reputation through student reviews and ratings
- **💰 Flexible Pricing** — Define monthly coaching fees (supports free coaching with 0 TL)
- **📈 Analytics Dashboard** — Track total students, pending requests, and ratings

### 🛡️ For Administrators

- **👥 User Management** — Full CRUD operations for all users (students, coaches, admins)
- **📊 Platform Analytics** — Track total users, students, coaches, and active rate percentage
- **🔔 Registration Monitoring** — View recent registrations across all user types in real-time
- **🗑️ Content Moderation** — Manage and moderate comments and user-generated content
- **🔧 System Oversight** — Maintain platform health and monitor user activity

### 🔐 Core Platform Features

- **🔐 JWT Authentication** — Secure token-based authentication system
- **🔑 Role-Based Access Control** — Separate permissions for students, coaches, and admins
- **⚡ Real-time Updates** — Dynamic status updates for guidance requests
- **💬 Comment System** — Students can leave detailed feedback on coach profiles
- **🔎 Advanced Search** — Multi-criteria filtering (university, department, name, rating, price)
- **📱 Responsive Design** — Mobile-friendly interface with modern dark theme
- **🌙 Dark Mode** — Eye-friendly dark theme throughout the application

---

## 🏗️ Tech Stack

| Layer | Technology | Highlights |
|:------|:-----------|:-----------|
| **Backend** | Spring Boot 4.0.0, Java 17+ | RESTful API with JPA/Hibernate ORM |
| **Frontend** | React 18, Vite 5.x | Fast SPA with Context API for state management |
| **Styling** | Tailwind CSS 3.4 | Utility-first CSS with custom dark theme palette |
| **Database** | MySQL 8.0 | Relational data model with optimized indexing |
| **Security** | Spring Security 6, JWT | Token-based auth with role-based authorization |
| **Documentation** | Swagger/OpenAPI 3 | Interactive API documentation at `/swagger-ui.html` |
| **Build Tools** | Maven, npm | Automated dependency management and building |
| **ORM** | Hibernate 6.x | Advanced entity relationships and query optimization |

---

## 🚀 Quick Start

### Prerequisites

- **Java 17+** (JDK installed and configured)
- **Node.js 18+** and npm 9+
- **MySQL 8.0+** (running locally or remotely)
- **Maven 3.8+**

---

### 📦 Backend Setup (Spring Boot)

```bash
# Clone the repository
git clone https://github.com/yourusername/kocluk.git
cd kocluk/backend

# Configure database connection
# Edit src/main/resources/application.properties:
spring.datasource.url=jdbc:mysql://localhost:3306/kocluk_db
spring.datasource.username=your_username
spring.datasource.password=your_password

# Build the project
./mvnw clean install

# Run the application
./mvnw spring-boot:run
```

**Backend will be running at:** `http://localhost:8080`  
**Swagger API Docs:** `http://localhost:8080/swagger-ui.html`

---

### ⚛️ Frontend Setup (React + Vite)

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Configure API endpoint (if needed)
# Edit src/services/api.js and update:
const API_BASE_URL = 'http://localhost:8080/api/v1';

# Start development server
npm run dev
```

**Frontend will be available at:** `http://localhost:5173`

---

### 🗄️ Database Setup

```sql
-- Create database
CREATE DATABASE kocluk_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Grant privileges
GRANT ALL PRIVILEGES ON kocluk_db.* TO 'your_username'@'localhost';
FLUSH PRIVILEGES;

-- Tables will be auto-created by Hibernate on first run
-- (spring.jpa.hibernate.ddl-auto=update)
```

---

## 📂 Project Structure

```
kocluk/
├── 📂 backend/                     # Spring Boot Application
│   ├── src/main/java/
│   │   └── com/nullsoft/kocluk/
│   │       ├── 🛡️ admin/          # Admin Controllers
│   │       │   ├── AdminCoachController.java
│   │       │   ├── AdminStudentController.java
│   │       │   ├── AdminUserController.java
│   │       │   └── AdminCommentController.java
│   │       ├── ⚙️ config/          # Application Configuration
│   │       │   ├── AppConfig.java           # Bean definitions
│   │       │   ├── SwaggerConfig.java       # API documentation config
│   │       │   └── WebConfig.java           # CORS configuration
│   │       ├── 🎮 controller/      # REST Controllers
│   │       │   ├── AuthController.java      # Authentication endpoints
│   │       │   ├── CoachController.java     # Coach management
│   │       │   ├── StudentController.java   # Student management
│   │       │   ├── GuidanceController.java  # Guidance requests
│   │       │   ├── CommentController.java   # Reviews & comments
│   │       │   ├── TaskController.java      # Task management
│   │       │   ├── TargetController.java    # Goal setting
│   │       │   └── ToDoListController.java  # Todo lists
│   │       ├── 📦 dto/             # Data Transfer Objects
│   │       │   ├── mapper/         # Entity-DTO Mappers
│   │       │   │   ├── BaseUserMapper.java
│   │       │   │   ├── CoachMapper.java
│   │       │   │   ├── StudentMapper.java
│   │       │   │   ├── GuidanceMapper.java
│   │       │   │   ├── CommentMapper.java
│   │       │   │   ├── TaskMapper.java
│   │       │   │   ├── TargetMapper.java
│   │       │   │   └── ToDoListMapper.java
│   │       │   ├── request/        # Request DTOs
│   │       │   │   ├── auth/       # Authentication requests
│   │       │   │   ├── coach/      # Coach update requests
│   │       │   │   ├── comment/    # Comment CRUD requests
│   │       │   │   ├── guidance/   # Guidance creation
│   │       │   │   ├── student/    # Student updates
│   │       │   │   ├── target/     # Target management
│   │       │   │   ├── task/       # Task operations
│   │       │   │   └── todolist/   # Todo list requests
│   │       │   └── response/       # Response DTOs
│   │       │       ├── AuthResponse.java
│   │       │       ├── BaseUserResponse.java
│   │       │       ├── CoachResponse.java
│   │       │       ├── CoachResponseWithStudents.java
│   │       │       ├── StudentResponse.java
│   │       │       ├── GuidanceResponse.java
│   │       │       ├── CommentResponse.java
│   │       │       ├── TaskResponse.java
│   │       │       ├── TargetResponse.java
│   │       │       └── ToDoListResponse.java
│   │       ├── 🗃️ entity/          # JPA Entities
│   │       │   ├── BaseUser.java            # Abstract user (Single Table Inheritance)
│   │       │   ├── Coach.java               # Extends BaseUser
│   │       │   ├── Student.java             # Extends BaseUser
│   │       │   ├── Parent.java              # Extends BaseUser
│   │       │   ├── DefaultUser.java         # Extends BaseUser
│   │       │   ├── Guidance.java            # Coach-Student relationship
│   │       │   ├── Comment.java             # Student reviews for coaches
│   │       │   ├── Task.java                # Tasks assigned by coaches
│   │       │   ├── Target.java              # Student goals/targets
│   │       │   ├── TodoList.java            # Student todo lists
│   │       │   ├── TestRecord.java          # Exam/test records
│   │       │   ├── Role.java                # Enum: STUDENT, COACH, ADMIN
│   │       │   ├── GuidanceStatus.java      # Enum: PENDING, APPROVED, REJECTED
│   │       │   └── TaskStatus.java          # Enum: TODO, IN_PROGRESS, DONE
│   │       ├── ⚠️ exception/        # Exception Handling
│   │       │   ├── GlobalExceptionHandler.java
│   │       │   ├── ErrorDetails.java
│   │       │   ├── ErrorMessages.java
│   │       │   ├── UserNotFoundException.java
│   │       │   ├── CoachNotFoundException.java
│   │       │   ├── StudentNotFoundException.java
│   │       │   ├── GuidanceNotFoundException.java
│   │       │   ├── CommentNotFoundException.java
│   │       │   ├── TaskNotFoundException.java
│   │       │   ├── TargetNotFoundException.java
│   │       │   ├── ToDoListNotFoundException.java
│   │       │   ├── NotAuthorizedException.java
│   │       │   ├── StudentAlreadyHasCoachException.java
│   │       │   └── ... (other custom exceptions)
│   │       ├── 🗄️ repository/      # Data Access Layer
│   │       │   ├── UserRepository.java
│   │       │   ├── CoachRepository.java
│   │       │   ├── StudentRepository.java
│   │       │   ├── GuidanceRepository.java
│   │       │   ├── CommentRepository.java
│   │       │   ├── TaskRepository.java
│   │       │   ├── TargetRepository.java
│   │       │   └── ToDoListRepository.java
│   │       ├── 🔐 security/        # Security & Authentication
│   │       │   ├── SecurityConfig.java      # Security configuration
│   │       │   ├── JwtAuthFilter.java       # JWT token filter
│   │       │   ├── JwtService.java          # JWT token generation/validation
│   │       │   └── CustomUserDetailsService.java
│   │       └── 🔧 service/         # Business Logic Layer
│   │           ├── AuthService.java         # Authentication logic
│   │           ├── UserService.java         # User management
│   │           ├── CoachService.java        # Coach operations
│   │           ├── StudentService.java      # Student operations
│   │           ├── GuidanceService.java     # Guidance management
│   │           ├── CommentService.java      # Comment handling
│   │           ├── TaskService.java         # Task management
│   │           ├── TargetService.java       # Target/goal handling
│   │           └── ToDoListService.java     # Todo list management
│   ├── src/main/resources/
│   │   ├── application.properties   # Application configuration
│   │   └── logback.xml             # Logging configuration
│   ├── pom.xml                      # Maven dependencies
│   └── mvnw                         # Maven wrapper
│
├── 📂 frontend/                    # React Application
│   ├── src/
│   │   ├── 🧩 components/          # Reusable UI Components
│   │   │   ├── Sidebar.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── CoachCard.jsx
│   │   │   ├── StatCard.jsx
│   │   │   ├── ReviewCard.jsx
│   │   │   └── ... (other components)
│   │   ├── 📄 pages/               # Page Components
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── CoachDashboard.jsx
│   │   │   ├── StudentDashboard.jsx
│   │   │   ├── FindCoaches.jsx
│   │   │   ├── CoachProfile.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   └── ... (other pages)
│   │   ├── 🔌 services/            # API Services
│   │   │   ├── api.js              # Axios configuration
│   │   │   ├── authService.js
│   │   │   ├── coachService.js
│   │   │   ├── studentService.js
│   │   │   └── ... (other services)
│   │   ├── 🎯 context/             # React Context
│   │   │   └── AuthContext.jsx     # Authentication state
│   │   ├── 🎨 assets/              # Static assets
│   │   ├── App.jsx                 # Main app component
│   │   └── main.jsx                # Entry point
│   ├── package.json                # npm dependencies
│   ├── vite.config.js              # Vite configuration
│   ├── tailwind.config.js          # Tailwind CSS config
│   └── index.html
│
└── 📂 docs/
    └── screenshots/                # Application Screenshots
        ├── admin_dashboard.jpeg
        ├── coach_dashboard.jpeg
        ├── coach_profile.jpeg
        ├── find_coaches.jpeg
        └── student_dashboard.jpeg
```

---

## 🔌 API Endpoints

### 🔐 Authentication

| Method | Endpoint | Description | Auth Required |
|:-------|:---------|:------------|:--------------|
| `POST` | `/api/v1/auth/register` | Register new user (student/coach) | ❌ No |
| `POST` | `/api/v1/auth/login` | Login and receive JWT token | ❌ No |

### 👨‍🏫 Coaches

| Method | Endpoint | Description | Auth Required |
|:-------|:---------|:------------|:--------------|
| `GET` | `/api/v1/coach` | Get all coaches | ✅ Yes |
| `GET` | `/api/v1/coach/me` | Get current coach profile | ✅ Coach |
| `GET` | `/api/v1/coach?email={email}` | Get coach by email | ✅ Yes |
| `GET` | `/api/v1/coach/search` | Search coaches (filters: department, university, firstName, lastName) | ✅ Yes |
| `PUT` | `/api/v1/coach/update` | Update coach profile | ✅ Coach |

### 👨‍🎓 Students

| Method | Endpoint | Description | Auth Required |
|:-------|:---------|:------------|:--------------|
| `GET` | `/api/v1/students/` | Get current student profile | ✅ Student |
| `PUT` | `/api/v1/students/update` | Update student profile | ✅ Student |

### 📝 Guidance Requests

| Method | Endpoint | Description | Auth Required |
|:-------|:---------|:------------|:--------------|
| `POST` | `/api/v1/guidance` | Create guidance request | ✅ Student |
| `GET` | `/api/v1/guidance/student/{id}` | Get student's guidances | ✅ Yes |
| `GET` | `/api/v1/guidance/coach/{id}` | Get coach's guidances | ✅ Yes |
| `PATCH` | `/api/v1/guidance/{id}/status` | Update guidance status (PENDING → APPROVED/REJECTED) | ✅ Coach |
| `GET` | `/api/v1/guidance/{id}` | Get guidance by ID | ✅ Yes |

### 💬 Comments & Reviews

| Method | Endpoint | Description | Auth Required |
|:-------|:---------|:------------|:--------------|
| `POST` | `/api/v1/comments` | Create comment/review for a coach | ✅ Student |
| `PUT` | `/api/v1/comments/{id}` | Update own comment | ✅ Student (owner) |
| `DELETE` | `/api/v1/comments/{id}` | Delete own comment | ✅ Student (owner) |
| `GET` | `/api/v1/comments/{id}` | Get comment by ID | ✅ Yes |
| `GET` | `/api/v1/comments/coachs/{email}` | Get all comments for a coach | ✅ Yes |

### ✅ Tasks

| Method | Endpoint | Description | Auth Required |
|:-------|:---------|:------------|:--------------|
| `POST` | `/api/v1/tasks` | Create task | ✅ Coach |
| `GET` | `/api/v1/tasks/{id}` | Get task by ID | ✅ Yes |
| `PUT` | `/api/v1/tasks/{id}` | Update task | ✅ Coach |
| `DELETE` | `/api/v1/tasks/{id}` | Delete task | ✅ Coach |

### 🎯 Targets (Goals)

| Method | Endpoint | Description | Auth Required |
|:-------|:---------|:------------|:--------------|
| `POST` | `/api/v1/targets` | Create target/goal | ✅ Student |
| `GET` | `/api/v1/targets/{id}` | Get target by ID | ✅ Yes |
| `PUT` | `/api/v1/targets/{id}` | Update target | ✅ Student |
| `DELETE` | `/api/v1/targets/{id}` | Delete target | ✅ Student |

### 📋 Todo Lists

| Method | Endpoint | Description | Auth Required |
|:-------|:---------|:------------|:--------------|
| `POST` | `/api/v1/todolists` | Create todo list | ✅ Student |
| `GET` | `/api/v1/todolists/{id}` | Get todo list by ID | ✅ Yes |
| `PUT` | `/api/v1/todolists/{id}` | Update todo list | ✅ Student |
| `DELETE` | `/api/v1/todolists/{id}` | Delete todo list | ✅ Student |

### 🛡️ Admin Operations

| Method | Endpoint | Description | Auth Required |
|:-------|:---------|:------------|:--------------|
| `GET` | `/api/v1/admin/users` | Get all users | ✅ Admin |
| `GET` | `/api/v1/admin/coaches` | Get all coaches with details | ✅ Admin |
| `GET` | `/api/v1/admin/students` | Get all students with details | ✅ Admin |
| `DELETE` | `/api/v1/admin/users/{id}` | Delete any user | ✅ Admin |
| `DELETE` | `/api/v1/admin/comments/{id}` | Delete any comment (moderation) | ✅ Admin |

---

## 🗄️ Database Schema

### Core Entities & Relationships

#### 👤 BaseUser (Abstract - Single Table Inheritance)
```java
@Entity
@Inheritance(strategy = InheritanceType.SINGLE_TABLE)
@DiscriminatorColumn(name = "user_type")
@Table(name = "base_users")
```

**Fields:**
- `id` (UUID) - Primary key
- `firstName`, `lastName` - User names
- `email` (unique) - Email address
- `username` (unique) - Username
- `phoneNumber` - Contact number
- `password` - Encrypted password (BCrypt)
- `role` (Enum) - STUDENT, COACH, ADMIN, PARENT
- `profileImage` (BLOB) - Profile picture
- `emailVerified` (boolean) - Email verification status
- `createdDate`, `updatedDate` - Timestamps

**Discriminator Values:**
- `Coach` → `"COACH"`
- `Student` → `"STUDENT"`
- `Parent` → `"PARENT"`
- `DefaultUser` → `"DEFAULT"`

#### 👨‍🏫 Coach (extends BaseUser)
**Additional Fields:**
- `university` - University name
- `department` - Department/field of study
- `bio` (TEXT) - Coach biography
- `price` (double) - Monthly coaching fee (0 = free)
- `available` (boolean) - Availability status
- `averageRating` (double) - Calculated from comments

**Relationships:**
- `@OneToMany` → `List<Guidance>` students (via guidances)
- `@OneToMany` → `List<Comment>` reviews

#### 👨‍🎓 Student (extends BaseUser)
**Additional Fields:**
- `school` - School/institution name
- `grade` - Current grade/year

**Relationships:**
- `@OneToMany` → `List<Guidance>` coaches (via guidances)
- `@OneToMany` → `List<Comment>` comments
- `@OneToMany` → `List<Target>` targets
- `@OneToMany` → `List<TodoList>` todoLists

#### 📝 Guidance (Many-to-Many relationship table)
**Fields:**
- `id` (UUID)
- `@ManyToOne` → `Coach` coach
- `@ManyToOne` → `Student` student
- `startDate`, `endDate` (LocalDate)
- `status` (Enum) - PENDING, APPROVED, REJECTED
- `active` (boolean)
- `price` (double)

**Relationships:**
- `@OneToMany` → `List<TestRecord>` testRecords

#### 💬 Comment (Review System)
**Fields:**
- `id` (UUID)
- `@ManyToOne` → `Coach` coach
- `@ManyToOne` → `Student` student
- `rating` (int) - 1 to 5 stars
- `comment` (TEXT)
- `createdAt` (LocalDateTime)

#### ✅ Task
**Fields:**
- `id` (UUID)
- `title`, `description`
- `status` (Enum) - TODO, IN_PROGRESS, DONE
- `dueDate` (LocalDate)
- `@ManyToOne` → `Guidance` guidance

#### 🎯 Target (Goals)
**Fields:**
- `id` (UUID)
- `title`, `description`
- `deadline` (LocalDate)
- `completed` (boolean)
- `@ManyToOne` → `Student` student

#### 📋 TodoList
**Fields:**
- `id` (UUID)
- `title`, `description`
- `completed` (boolean)
- `createdAt` (LocalDateTime)
- `@ManyToOne` → `Student` student

---

## 🔧 Configuration

### Backend Configuration (`application.properties`)

```properties
# Application Name
spring.application.name=kocluk

# Database Configuration
spring.datasource.url=jdbc:mysql://localhost:3306/kocluk_db_test
spring.datasource.username=root
spring.datasource.password=root
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

# JPA/Hibernate Configuration
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQL8Dialect

# Logging Configuration
logging.level.root=INFO
logging.level.com.nullsoft.kocluk=INFO
logging.level.com.nullsoft.kocluk.service=DEBUG
logging.level.com.nullsoft.kocluk.controller=DEBUG
logging.level.org.springframework.web=INFO
logging.level.org.springframework.security=INFO
logging.level.org.hibernate.SQL=DEBUG
logging.level.org.hibernate.type.descriptor.sql.BasicBinder=TRACE

# Logging Pattern
logging.pattern.console=%d{yyyy-MM-dd HH:mm:ss} - %logger{36} - %msg%n
logging.pattern.file=%d{yyyy-MM-dd HH:mm:ss} [%thread] %-5level %logger{36} - %msg%n

# File Logging
logging.file.name=logs/application.log
logging.file.max-size=10MB
logging.file.max-history=30

# JWT Configuration (Add to application.properties)
jwt.secret=your-secret-key-here
jwt.expiration=86400000
```

### Frontend API Configuration (`src/services/api.js`)

```javascript
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api/v1';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add JWT token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
```

### CORS Configuration

Backend already configured to allow:
- `http://localhost:3000` (Create React App)
- `http://localhost:5173` (Vite)

Update `SecurityConfig.java` if you need additional origins.

---

## ✅ Best Practices Implemented

1. **✨ Clean Architecture** — Clear separation: Controller → Service → Repository layers
2. **📦 DTO Pattern** — Entities never exposed directly; all responses use DTOs
3. **🔄 Mapper Classes** — Dedicated classes for Entity ↔ DTO conversions
4. **🔐 JWT Security** — Stateless authentication with access tokens
5. **🔑 Role-Based Authorization** — `@PreAuthorize` annotations for endpoint security
6. **⚠️ Global Exception Handling** — Centralized exception management with custom exceptions
7. **📝 Comprehensive Logging** — SLF4J logging with different levels per package
8. **🌐 CORS Configuration** — Secure cross-origin resource sharing
9. **📚 API Documentation** — Complete Swagger/OpenAPI documentation
10. **🗃️ Single Table Inheritance** — Efficient BaseUser hierarchy with discriminator column
11. **🎯 RESTful Design** — Proper HTTP verbs and status codes
12. **🔍 Custom Queries** — Optimized repository methods with `@Query`

---

## 🚧 Future Enhancements

### High Priority
- [ ] **Pagination & Sorting** — Add pagination to all list endpoints for better performance
- [ ] **Refresh Token Mechanism** — Implement JWT refresh tokens for extended sessions
- [ ] **Email Verification** — Send verification emails on registration
- [ ] **Password Reset Flow** — Forgot password with email recovery
- [ ] **Input Validation** — Add comprehensive `@Valid` annotations to all DTOs
- [ ] **File Upload to Cloud** — Integrate AWS S3/Cloudinary for profile images
- [ ] **Unit & Integration Tests** — Achieve 80%+ test coverage

### Medium Priority
- [ ] **Real-time Notifications** — WebSocket integration for live updates
- [ ] **Advanced Search** — Elasticsearch integration for fuzzy search
- [ ] **Analytics Dashboard** — Detailed metrics and charts for admins
- [ ] **Payment Integration** — Integrate Stripe/PayPal for coach payments
- [ ] **Calendar Integration** — Google Calendar sync for sessions
- [ ] **Video Call Feature** — Integrate Zoom/Google Meet for virtual coaching
- [ ] **Messaging System** — In-app chat between coaches and students

### Low Priority
- [ ] **Multi-language Support** — i18n for Turkish/English
- [ ] **Mobile Apps** — Native iOS/Android apps
- [ ] **Social Login** — Google/Facebook OAuth integration
- [ ] **Recommendation Engine** — AI-powered coach suggestions
- [ ] **Gamification** — Badges, points, and achievements
- [ ] **Blog System** — Educational content from coaches
- [ ] **Forum/Community** — Discussion boards for students

### DevOps
- [ ] **Docker Compose** — One-command deployment
- [ ] **CI/CD Pipeline** — GitHub Actions for automated testing and deployment
- [ ] **Environment Variables** — Move secrets from application.properties
- [ ] **Health Checks** — Spring Boot Actuator endpoints
- [ ] **Monitoring** — Prometheus + Grafana integration
- [ ] **Rate Limiting** — API rate limiting to prevent abuse

---

## 🐛 Known Issues & Limitations

1. **No Pagination** — Large datasets may cause performance issues
2. **Missing Input Validation** — Some DTOs lack `@Valid` annotations
3. **Hardcoded Secrets** — Database credentials in `application.properties` (should use env vars)
4. **Limited Error Messages** — Validation failures don't provide detailed messages
5. **No Rate Limiting** — API endpoints are vulnerable to abuse
6. **Profile Images** — Stored as BLOB in database (should use cloud storage)
7. **No Refresh Tokens** — JWT tokens expire without refresh mechanism
8. **Missing Email Service** — Email verification not implemented
9. **Basic Search** — No fuzzy search or typo tolerance
10. **Manual Testing Only** — No automated test suite

---

## 🤝 Contributing

Contributions are welcome! If you'd like to contribute to Kocluk, please follow these steps:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/AmazingFeature`)
3. **Commit** your changes (`git commit -m 'Add some AmazingFeature'`)
4. **Push** to the branch (`git push origin feature/AmazingFeature`)
5. **Open** a Pull Request

### Contribution Guidelines

- Follow existing code style and conventions
- Write meaningful commit messages
- Add comments for complex logic
- Update documentation if needed
- Test your changes thoroughly before submitting

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

## 👥 Team

| Role | Responsibilities |
|:-----|:-----------------|
| **Backend Developer** | Spring Boot API, Security, Database Design, Business Logic |
| **Frontend Developer** | React UI, State Management, Responsive Design, User Experience |
| **Full Stack Integration** | API Integration, Authentication Flow, End-to-End Testing |

---

## 📞 Contact & Support

For questions, suggestions, or support:

- **Email:** support@kocluk.com (placeholder)
- **GitHub Issues:** [Create an issue](https://github.com/yourusername/kocluk/issues)
- **Documentation:** [Wiki](https://github.com/yourusername/kocluk/wiki)

---

## 🙏 Acknowledgments

- **Spring Boot Team** — For the excellent framework
- **React & Vite Teams** — For the blazing fast dev experience
- **Tailwind CSS** — For the amazing utility-first CSS framework
- **Open Source Community** — For inspiration and learning resources

---

<p align="center">
  <br />
  <i>🎓 Empowering students through volunteer coaching.</i>
  <br />
  <i>📚 Building bridges between knowledge and opportunity.</i>
  <br /><br />
  <strong>© 2026 Kocluk (Gönüllü Akademi) — Volunteer Coaching Platform</strong>
</p>
