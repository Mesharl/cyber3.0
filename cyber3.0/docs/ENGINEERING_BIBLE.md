# CyberEveryware Platform — Engineering Bible

**Version:** 1.0  
**Classification:** Internal — Confidential  
**Maintained by:** Engineering Team

---

## Table of Contents

1. Executive Vision
2. Product Requirements
3. Business Architecture
4. Software Architecture
5. Database Design
6. Backend Documentation
7. Frontend Documentation
8. Security Architecture
9. API Reference
10. Infrastructure & Deployment
11. Testing Strategy
12. Compliance & Privacy
13. Disaster Recovery
14. Permissions Matrix
15. Future Roadmap

---

## 1. Executive Vision

### Mission Statement
CyberEveryware delivers professional cybersecurity education built specifically for NGOs and civil society organizations across Africa — one organization, one community, and one individual at a time.

### Strategic Goals
- Reach 50,000 learners within 36 months of production launch
- Establish the DPA 2019 + NIST CSF 2.0 curriculum as the regional standard for NGO cybersecurity training
- Achieve and maintain ODPC registration and full DPA 2019 compliance
- Sustain a platform capable of serving concurrent users at scale without architectural rework

### Success Metrics
| Metric | Target (12 months) | Target (36 months) |
|---|---|---|
| Registered users | 5,000 | 50,000 |
| Course completion rate | >40% | >50% |
| Certificates issued | 2,000 | 20,000 |
| Platform uptime | 99.5% | 99.9% |
| Page load time (p95) | <3s | <2s |

---

## 2. Product Requirements

### User Roles
| Role | Description |
|---|---|
| Learner | Registered individual; can enroll in courses, complete lessons, take quizzes, submit capstones, earn certificates |
| Instructor | Can be granted elevated access to review capstone submissions |
| Admin | Full platform access including user management, audit logs, and statistics |

### Full Course Curriculum

**Module 1: Navigating the Cyber Threat Landscape** (15 lessons, 40 quiz questions)
| # | Lesson | Duration |
|---|---|---|
| 1 | What Is an NGO and How Do They Operate? | 15 min |
| 2 | The Digitalization Shift and Its Security Implications | 20 min |
| 3 | Why NGOs Are Targeted | 20 min |
| 4 | Financial and Operational Constraints | 15 min |
| 5 | The Kenya Data Protection Act (DPA) 2019 | 25 min |
| 6 | The NIST Cybersecurity Framework 2.0 for NGOs | 25 min |
| 7 | What is Cybersecurity? Foundations and the CIA Triad | 90 min |
| 8 | The Evolution of Cybersecurity: From Mainframes to AI | 60 min |
| 9 | Cyber Threats and Threat Actors | 90 min |
| 10 | Digital Transformation and the Modern Attack Surface | 75 min |
| 11 | Understanding Organizations and Why They Are Targeted | 90 min |
| 12 | Attacker Motivations: Why Organizations Are Attacked | 90 min |
| 13 | Data Protection, Privacy, and Legal Responsibilities | 120 min |
| 14 | Cybersecurity Case Studies and Lessons Learned | 120 min |
| 15 | Introduction to Cybersecurity Frameworks: NIST CSF 2.0 in Depth | 120 min |

**Module 2: Assess, Protect, Repeat — Security Posture & Risk Management** (3 lessons, 5 quiz questions)

**Module 3: Securing Your Team — Tools, Access and a Culture of Safety** (4 lessons, 5 quiz questions)

**Total:** 22 lessons, 50 quiz questions across 3 modules

### Core Features (Phase 1 — Current Build)
- Public course catalogue
- User registration and authentication with refresh token rotation
- Course enrollment
- Lesson viewer with completion tracking
- Module knowledge check quizzes (5 questions per module, 80% pass threshold)
- Capstone submission system
- Certificate issuance on course completion with unique verifiable IDs
- Learner dashboard with progress tracking
- Admin panel: user management, capstone review, audit logs, platform statistics

### Out of Scope (Phase 1)
- Payment processing
- Email notification service
- Video content hosting
- Discussion forums
- Mobile applications

---

## 3. Business Architecture

### Domain Model

```
Bounded Contexts:

Identity        → User, Account, Role, Session, AuditLog
Learning        → Course, Module, Lesson, Enrollment, LessonCompletion
Assessment      → Quiz, QuizQuestion, QuizAttempt, Capstone, CapstoneSubmission
Certification   → Certificate
Administration  → AdminActions, PlatformStats
```

### Entity Relationships (Summary)

```
User
 ├── many Enrollments → Course
 ├── many LessonCompletions → Lesson
 ├── many QuizAttempts → Module
 ├── many CapstoneSubmissions → Module
 ├── many Certificates → Course
 ├── many RefreshTokens
 └── many AuditLogs

Course
 └── many Modules
      ├── many Lessons
      └── many QuizQuestions
```

---

## 4. Software Architecture

### Architecture Pattern
Modular monolith with clear domain separation. Designed to extract microservices (Identity, Learning, Assessment, Certification) when load exceeds monolith capacity. Target microservice split: 10,000+ DAU.

### Technology Stack
| Layer | Technology | Rationale |
|---|---|---|
| Frontend | React 18, React Router 6 | Industry standard; large talent pool; SPA for fast UX |
| Backend | Node.js 20, Express 4 | Non-blocking I/O ideal for concurrent API requests |
| Database | PostgreSQL 16 | ACID compliance; JSON support; proven at scale |
| ORM/Query | Knex.js | SQL-level control; migration management; no magic |
| Authentication | JWT (access 15min) + Refresh Token (7d, httpOnly cookie) | Industry security standard; token rotation prevents replay |
| Password Hashing | bcrypt (cost factor 12) | OWASP recommended |
| Reverse Proxy | Nginx | High-performance static serving + API proxy |
| Containerization | Docker + Docker Compose | Environment parity; easy horizontal scaling |

### Request Flow

```
Browser
  │
  ├── Static assets → Nginx (served from build/)
  │
  └── /api/* requests → Nginx proxy → Express
                                          │
                                    Helmet (security headers)
                                          │
                                    CORS (origin check)
                                          │
                                    Global rate limiter (300 req/15min)
                                          │
                                    Route-specific rate limiters
                                          │
                                    Input validation (express-validator)
                                          │
                                    Auth middleware (JWT verify)
                                          │
                                    Role middleware (RBAC check)
                                          │
                                    Controller (business logic)
                                          │
                                    Knex (SQL query)
                                          │
                                    PostgreSQL
                                          │
                                    JSON response
                                          │
                                    Audit log write (async)
                                          │
                                    Error handler
```

---

## 5. Database Design

### Tables

#### users
| Column | Type | Constraints |
|---|---|---|
| id | SERIAL | PRIMARY KEY |
| full_name | VARCHAR(200) | NOT NULL |
| email | VARCHAR(254) | NOT NULL, UNIQUE |
| password_hash | VARCHAR(255) | NOT NULL |
| role | ENUM(learner, instructor, admin) | NOT NULL, DEFAULT learner |
| is_active | BOOLEAN | NOT NULL, DEFAULT true |
| email_verified | BOOLEAN | NOT NULL, DEFAULT false |
| organization | VARCHAR(200) | NULLABLE |
| bio | TEXT | NULLABLE |
| created_at | TIMESTAMP | AUTO |
| updated_at | TIMESTAMP | AUTO |

#### courses
| Column | Type | Constraints |
|---|---|---|
| id | SERIAL | PRIMARY KEY |
| title | VARCHAR(300) | NOT NULL |
| slug | VARCHAR(300) | NOT NULL, UNIQUE |
| description | TEXT | NOT NULL |
| long_description | TEXT | NULLABLE |
| level | VARCHAR(50) | DEFAULT 'Beginner' |
| duration_hours | VARCHAR(20) | NULLABLE |
| category | VARCHAR(100) | NULLABLE |
| is_published | BOOLEAN | DEFAULT false |
| is_free | BOOLEAN | DEFAULT false |
| price | DECIMAL(10,2) | DEFAULT 0 |

#### modules
| Column | Type | Constraints |
|---|---|---|
| id | SERIAL | PRIMARY KEY |
| course_id | INTEGER | FK → courses.id CASCADE DELETE |
| title | VARCHAR(300) | NOT NULL |
| description | TEXT | NULLABLE |
| position | INTEGER | NOT NULL, DEFAULT 0 |

#### lessons
| Column | Type | Constraints |
|---|---|---|
| id | SERIAL | PRIMARY KEY |
| module_id | INTEGER | FK → modules.id CASCADE DELETE |
| title | VARCHAR(300) | NOT NULL |
| content | TEXT | NOT NULL |
| position | INTEGER | NOT NULL, DEFAULT 0 |
| duration_minutes | INTEGER | NOT NULL, DEFAULT 10 |

#### quiz_questions
| Column | Type | Constraints |
|---|---|---|
| id | SERIAL | PRIMARY KEY |
| module_id | INTEGER | FK → modules.id CASCADE DELETE |
| question | TEXT | NOT NULL |
| options | JSONB | NOT NULL (array of 4 strings) |
| correct_index | INTEGER | NOT NULL (0-3) |
| rationale | TEXT | NULLABLE |
| position | INTEGER | NOT NULL, DEFAULT 0 |

#### enrollments
| Column | Type | Constraints |
|---|---|---|
| id | SERIAL | PRIMARY KEY |
| user_id | INTEGER | FK → users.id CASCADE DELETE |
| course_id | INTEGER | FK → courses.id CASCADE DELETE |
| enrolled_at | TIMESTAMP | DEFAULT NOW() |
| completed_at | TIMESTAMP | NULLABLE |
| UNIQUE | (user_id, course_id) | |

#### lesson_completions
| Column | Type | Constraints |
|---|---|---|
| id | SERIAL | PRIMARY KEY |
| user_id | INTEGER | FK → users.id CASCADE DELETE |
| lesson_id | INTEGER | FK → lessons.id CASCADE DELETE |
| completed_at | TIMESTAMP | DEFAULT NOW() |
| UNIQUE | (user_id, lesson_id) | |

#### quiz_attempts
| Column | Type | Constraints |
|---|---|---|
| id | SERIAL | PRIMARY KEY |
| user_id | INTEGER | FK → users.id CASCADE DELETE |
| module_id | INTEGER | FK → modules.id CASCADE DELETE |
| answers | JSONB | NOT NULL |
| score | INTEGER | NOT NULL |
| total | INTEGER | NOT NULL |
| passed | BOOLEAN | DEFAULT false |
| attempted_at | TIMESTAMP | DEFAULT NOW() |

#### certificates
| Column | Type | Constraints |
|---|---|---|
| id | SERIAL | PRIMARY KEY |
| user_id | INTEGER | FK → users.id CASCADE DELETE |
| course_id | INTEGER | FK → courses.id CASCADE DELETE |
| certificate_id | VARCHAR(64) | NOT NULL, UNIQUE (UUID v4) |
| issued_at | TIMESTAMP | DEFAULT NOW() |
| UNIQUE | (user_id, course_id) | |

#### audit_logs
| Column | Type | Constraints |
|---|---|---|
| id | SERIAL | PRIMARY KEY |
| user_id | INTEGER | FK → users.id SET NULL |
| action | VARCHAR(100) | NOT NULL |
| ip_address | VARCHAR(45) | NULLABLE |
| details | TEXT | NULLABLE (JSON) |
| created_at | TIMESTAMP | DEFAULT NOW() |

#### refresh_tokens
| Column | Type | Constraints |
|---|---|---|
| id | SERIAL | PRIMARY KEY |
| user_id | INTEGER | FK → users.id CASCADE DELETE |
| token_hash | VARCHAR(255) | NOT NULL, UNIQUE |
| device_hint | VARCHAR(255) | NULLABLE |
| expires_at | TIMESTAMP | NOT NULL |

### Indexes
```sql
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_enrollments_user ON enrollments(user_id);
CREATE INDEX idx_enrollments_course ON enrollments(course_id);
CREATE INDEX idx_lesson_completions_user ON lesson_completions(user_id);
CREATE INDEX idx_audit_logs_user ON audit_logs(user_id);
CREATE INDEX idx_audit_logs_created ON audit_logs(created_at DESC);
CREATE INDEX idx_refresh_tokens_user ON refresh_tokens(user_id);
```

---

## 6. Backend Documentation

### Directory Structure
```
backend/
├── src/
│   ├── server.js           Entry point; middleware stack; route mounting
│   ├── controllers/
│   │   ├── authController.js     Registration, login, refresh, logout, me, changePassword
│   │   ├── courseController.js   List, get, enroll, getLesson, completeLesson
│   │   ├── quizController.js     getQuiz, submitQuiz, submitCapstone, myCapstones
│   │   ├── dashboardController.js getDashboard
│   │   └── adminController.js    listUsers, setUserActive, setUserRole, capstones, audit, stats
│   ├── middleware/
│   │   ├── auth.js           requireAuth, requireRole, optionalAuth
│   │   ├── errorHandler.js   Global error handler
│   │   ├── rateLimiters.js   globalLimiter, authLimiter, quizLimiter
│   │   └── validate.js       express-validator result handler
│   ├── routes/
│   │   ├── auth.js           /api/auth/*
│   │   ├── courses.js        /api/courses/*, /api/lessons/*, /api/modules/*, /api/dashboard
│   │   └── admin.js          /api/admin/*
│   ├── validators/
│   │   └── authValidators.js registerRules, loginRules, changePasswordRules
│   ├── utils/
│   │   ├── tokens.js         JWT sign/verify/hash utilities
│   │   └── logger.js         Winston logger
│   └── db/
│       ├── index.js          Knex connection pool
│       ├── migrate.js        Run once to create all tables
│       └── seed.js           Populate admin user and course content
├── Dockerfile
├── .env.example
└── package.json
```

### Authentication Flow

```
POST /api/auth/register
  → Validate input (express-validator)
  → Check email uniqueness
  → bcrypt hash password (cost 12)
  → INSERT user
  → Sign access token (15min JWT)
  → Generate refresh token (UUID v4)
  → Store SHA-256 hash of refresh token in DB
  → Set refresh token in HttpOnly cookie
  → Return access token + user object

POST /api/auth/login
  → Validate input
  → Fetch user by email
  → bcrypt.compare password (timing-safe)
  → Write audit log (LOGIN or LOGIN_FAILED)
  → Issue access token + refresh token (same as register)

POST /api/auth/refresh
  → Read refresh token from cookie
  → JWT verify
  → Lookup SHA-256 hash in DB
  → Check expiry
  → DELETE old refresh token (rotation)
  → Issue new refresh token + new access token
  → Set new cookie

POST /api/auth/logout
  → Delete refresh token from DB
  → Clear cookie

Authenticated requests
  → Read Authorization: Bearer <token>
  → JWT verify (15min expiry)
  → Fetch user from DB (check is_active)
  → Attach req.user
  → If 401, frontend auto-calls /refresh then retries once
```

### Rate Limiting Strategy
| Limiter | Window | Max Requests | Applied To |
|---|---|---|---|
| globalLimiter | 15 min | 300 | All routes |
| authLimiter | 15 min | 20 (failed only) | /auth/register, /auth/login, /auth/refresh |
| quizLimiter | 60 min | 30 | /modules/:id/quiz/submit |

### Password Policy
Minimum 10 characters. Must contain: uppercase letter, lowercase letter, digit, special character. Enforced at registration and password change via express-validator. Hashed with bcrypt cost factor 12 (~250ms on modern hardware).

---

## 7. Frontend Documentation

### Directory Structure
```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── index.js            React entry point
│   ├── App.js              Router and layout wrapper
│   ├── assets/
│   │   └── logo.png        CyberEveryware logo
│   ├── styles/
│   │   └── global.css      Design system; CSS variables; utility classes
│   ├── hooks/
│   │   └── useAuth.js      AuthContext; user state; login/register/logout
│   ├── utils/
│   │   └── api.js          Fetch wrapper; token injection; auto-refresh logic
│   ├── components/
│   │   └── layout/
│   │       ├── Navbar.js / Navbar.css
│   │       └── Footer.js / Footer.css
│   └── pages/
│       ├── Home.js / Home.css
│       ├── Courses.js / Courses.css
│       ├── CourseDetail.js / CourseDetail.css
│       ├── Lesson.js / Lesson.css
│       ├── Quiz.js / Quiz.css
│       ├── Dashboard.js / Dashboard.css
│       ├── Admin.js / Admin.css
│       ├── Login.js
│       ├── Register.js
│       ├── Auth.css         (shared auth page styles)
│       ├── About.js / About.css
│       ├── Privacy.js
│       └── Terms.js
```

### Design System
CSS custom properties (variables) defined in global.css:
- Colors: --black (#0a0a0a), --red (#c0392b), --green (#1e8449), --white (#ffffff) + tints/shades
- Typography: Space Grotesk (display/headings), Inter (body), JetBrains Mono (code/meta)
- Components: .btn, .card, .badge, .form-input, .alert, .progress-bar, .data-table

### Authentication State Machine
```
App loads
  → AuthContext tries /auth/refresh
  → Success: user set, access token stored in memory
  → Failure: user = null (public mode)

User logs in
  → POST /auth/login
  → Access token stored in JS memory (not localStorage)
  → Refresh token in HttpOnly cookie

API request
  → Authorization: Bearer <accessToken>
  → 401 received → auto POST /auth/refresh → retry once

User logs out
  → POST /auth/logout (clears cookie server-side)
  → access token cleared from memory
  → user state set to null
```

### Component Interactions

```
CourseDetail page
  → GET /courses/:slug (optionalAuth)
  → Renders module/lesson list
  → If enrolled: shows lesson links and quiz links
  → Enroll button → POST /courses/:slug/enroll (requireAuth)

Lesson page
  → GET /lessons/:lessonId
  → Renders HTML content via dangerouslySetInnerHTML (content is server-controlled, no XSS from users)
  → Mark Complete → POST /lessons/:lessonId/complete
  → If all lessons done: certificate issued, shown on screen

Quiz page
  → GET /modules/:moduleId/quiz
  → User selects options → local state only
  → Submit → POST /modules/:moduleId/quiz/submit
  → Results rendered with per-question rationale
  → Retake available if failed
```

---

## 8. Security Architecture

### Threat Model Summary

| Threat | Mitigation |
|---|---|
| Credential stuffing | authLimiter (20 req/15min, failures only); bcrypt timing safety |
| JWT theft | Access tokens short-lived (15min); refresh in HttpOnly cookie |
| Refresh token replay | Token rotation: old token deleted on refresh |
| XSS | HttpOnly cookies; CSP headers via Helmet; React auto-escaping |
| CSRF | SameSite=Strict cookie; no cookie-based auth for state-changing ops |
| SQL injection | Parameterized queries via Knex; no raw string interpolation |
| Mass assignment | Controllers explicitly select/destructure permitted fields |
| IDOR | All data queries filter by req.user.id |
| Privilege escalation | requireRole middleware checked on every admin route |
| Brute force | Rate limiters on all auth endpoints |
| Clickjacking | X-Frame-Options: DENY via Helmet |
| MIME sniffing | X-Content-Type-Options: nosniff via Helmet |
| Oversized payloads | express body parser limit 10kb |
| Path traversal | No filesystem operations on user input |
| Sensitive data exposure | Passwords never returned in responses; only hashed |

### Security Headers (Helmet)
```
Content-Security-Policy: default-src 'self'; style-src 'self' 'unsafe-inline' fonts.googleapis.com; font-src 'self' fonts.gstatic.com; img-src 'self' data: blob:; script-src 'self'; connect-src 'self'
Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: geolocation=(), microphone=(), camera=()
```

### Audit Events Logged
- REGISTER
- LOGIN
- LOGIN_FAILED
- PASSWORD_CHANGED

---

## 9. API Reference

### Authentication

| Method | Path | Auth | Description |
|---|---|---|---|
| POST | /api/auth/register | None | Create account |
| POST | /api/auth/login | None | Login |
| POST | /api/auth/refresh | Cookie | Rotate refresh token |
| POST | /api/auth/logout | Optional | Invalidate refresh token |
| GET | /api/auth/me | Bearer | Get current user |
| POST | /api/auth/change-password | Bearer | Change password |

### Courses

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | /api/courses | Optional | List published courses |
| GET | /api/courses/:slug | Optional | Course detail + modules |
| POST | /api/courses/:slug/enroll | Bearer | Enroll in course |
| GET | /api/lessons/:lessonId | Optional | Get lesson content |
| POST | /api/lessons/:lessonId/complete | Bearer | Mark lesson complete |
| GET | /api/modules/:moduleId/quiz | Optional | Get quiz questions |
| POST | /api/modules/:moduleId/quiz/submit | Bearer | Submit quiz answers |
| POST | /api/modules/:moduleId/capstone | Bearer | Submit capstone |
| GET | /api/capstones/mine | Bearer | List own capstones |
| GET | /api/dashboard | Bearer | Learner dashboard data |

### Admin

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | /api/admin/stats | Admin | Platform statistics |
| GET | /api/admin/users | Admin | List all users |
| PATCH | /api/admin/users/:id/active | Admin | Activate/deactivate user |
| PATCH | /api/admin/users/:id/role | Admin | Change user role |
| GET | /api/admin/capstones | Admin | All capstone submissions |
| PATCH | /api/admin/capstones/:id | Admin | Review capstone |
| GET | /api/admin/audit-logs | Admin | Recent audit events |

### System

| Method | Path | Auth | Description |
|---|---|---|---|
| GET | /api/health | None | Health check |

---

## 10. Infrastructure & Deployment

### Local Development
```bash
# 1. Clone repository
# 2. Copy environment files
cp .env.example .env
cp backend/.env.example backend/.env

# 3. Start database
docker run -d --name pg -e POSTGRES_DB=cybereveryware \
  -e POSTGRES_PASSWORD=devpassword -p 5432:5432 postgres:16-alpine

# 4. Backend
cd backend && npm install
node src/db/migrate.js
node src/db/seed.js
npm run dev

# 5. Frontend
cd frontend && npm install
npm start
```

### Production Deployment (Docker Compose)
```bash
cp .env.example .env
# Fill in DB_PASSWORD, JWT_SECRET, JWT_REFRESH_SECRET, FRONTEND_URL
docker-compose up -d --build
docker-compose exec backend node src/db/migrate.js
docker-compose exec backend node src/db/seed.js
```

### Scaling to 50,000 Users

**Phase 1 (0-5,000 users): Current architecture**
- Single server: 2 vCPU, 4GB RAM
- Single PostgreSQL instance
- Docker Compose

**Phase 2 (5,000-20,000 users)**
- Add Redis for session caching and rate limiting
- Separate database server
- Add read replica for dashboard queries
- Nginx load balancer across 2 backend instances

**Phase 3 (20,000-50,000 users)**
- Managed PostgreSQL (RDS or Cloud SQL) with connection pooling (PgBouncer)
- 3-5 backend instances behind load balancer
- CDN for static assets
- Redis Cluster for caching
- Separate services for Identity vs Learning domains

**Database Connection Capacity**
Current pool: min 2, max 20 connections per backend instance. PostgreSQL default max_connections: 100. Supports 5 backend instances before PgBouncer required.

---

## 11. Testing Strategy

### Unit Tests (to implement with Jest)
- authController: register validation, login timing safety, token rotation
- quizController: score calculation, pass/fail threshold
- rateLimiters: verify limits trigger

### Integration Tests (to implement with Supertest)
- Full auth flow: register → login → refresh → logout
- Course enrollment → lesson completion → certificate issuance
- Quiz submission scoring accuracy
- Admin role gate enforcement

### Manual Test Checklist
```
[ ] Register with valid credentials
[ ] Register with duplicate email (expect 409)
[ ] Register with weak password (expect 422)
[ ] Login with correct credentials
[ ] Login with wrong password (expect 401)
[ ] Access /api/dashboard without token (expect 401)
[ ] Access /api/admin/stats as learner (expect 403)
[ ] Enroll in course
[ ] Complete all lessons → verify certificate issued
[ ] Take quiz → pass (>=80%) → verify passed: true
[ ] Take quiz → fail (<80%) → verify passed: false
[ ] Submit capstone → verify status: submitted
[ ] Admin: review capstone → verify status: reviewed
[ ] Admin: deactivate user → verify login fails
[ ] Rate limit: 21 login attempts within 15min → verify 429
```

### Load Test (Apache Bench or k6)
```bash
# Simulate 500 concurrent users, 10,000 total requests
ab -n 10000 -c 500 -H "Authorization: Bearer TOKEN" \
   http://localhost:4000/api/courses
```

---

## 12. Compliance & Privacy

### Kenya Data Protection Act 2019 Compliance Checklist

| Requirement | Status | Implementation |
|---|---|---|
| ODPC Registration | Required on launch | Register at odpc.go.ke |
| Privacy Notice | Implemented | /privacy route |
| Terms of Service | Implemented | /terms route |
| Lawful basis documented | Implemented | Privacy Policy Section 3 |
| Data minimization | Implemented | Only collect name, email, org |
| Secure processing | Implemented | bcrypt, TLS, HttpOnly cookies |
| Breach notification procedure | Documented | Privacy Policy Section 9 |
| Data retention policy | Documented | Privacy Policy Section 6 |
| Data subject rights | Documented | Privacy Policy Section 8 |
| Third-party processor agreements | Required | Before using any SaaS provider |
| Cross-border transfer controls | Documented | Privacy Policy Section 11 |

---

## 13. Disaster Recovery

### Backup Strategy
- Database: automated daily pg_dump to encrypted object storage; 30-day retention
- Application: stateless — rebuilt from Docker images in source control
- Secrets: stored in environment variables; never in source code or images

### Recovery Procedures

**Database failure**
1. Promote read replica (if available) OR restore from latest backup
2. Update DB_HOST in environment variables
3. Restart backend containers
4. Verify /api/health responds

**Full server failure**
1. Provision new server
2. Pull Docker images from registry
3. Restore environment variables from secrets vault
4. Run `docker-compose up -d`
5. Restore database from backup
6. Verify all routes operational

**RTO target:** 4 hours (Phase 1)
**RPO target:** 24 hours (Phase 1)

---

## 14. Permissions Matrix

| Action | Learner | Instructor | Admin |
|---|---|---|---|
| View published courses | Yes | Yes | Yes |
| Enroll in course | Yes | Yes | Yes |
| Complete lessons | Yes | Yes | Yes |
| Take quizzes | Yes | Yes | Yes |
| Submit capstone | Yes | Yes | Yes |
| Earn certificate | Yes | Yes | Yes |
| View dashboard | Own only | Own only | Yes |
| Review capstones | No | No | Yes |
| View all users | No | No | Yes |
| Deactivate users | No | No | Yes |
| Change user roles | No | No | Yes |
| View audit logs | No | No | Yes |
| View platform stats | No | No | Yes |
| Create/edit courses | No | No | Yes |
| Publish/unpublish courses | No | No | Yes |

---

## 15. Future Roadmap

### Phase 2 Features
- Email verification on registration (SendGrid or AWS SES)
- Password reset via email token
- PDF certificate generation with QR code verification
- Public certificate verification endpoint (/verify/:certificateId)
- Course search and filtering
- Capstone self-assessment rubric
- Email notifications (enrollment confirmation, certificate award)

### Phase 3 Features
- Additional course categories
- Video lesson support (self-hosted or YouTube integration)
- Discussion forums per course
- Cohort-based learning (start/end dates)
- Organization accounts (group enrollment, team dashboards)
- Payment integration (Stripe or M-Pesa via Daraja API)
- Mobile applications (React Native)

### Phase 4 — AI Integration
- AI-powered quiz question generation from lesson content
- Personalized learning path recommendations
- AI tutor chatbot (RAG over course content)

### Infrastructure Evolution
- Migrate to managed Kubernetes when concurrent users exceed 1,000
- Introduce Redis for caching and rate limiting state (replacing in-memory express-rate-limit)
- CDN for static assets and lesson content delivery
- Separate read replicas for analytics queries

---

*End of Engineering Bible v1.0*
*This document is a living specification. Update it whenever architectural decisions change.*
