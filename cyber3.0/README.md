# CyberEveryware Platform

Cybersecurity training platform for NGOs and civil society organizations across Africa.

## Quick Start (Local Development)

### Prerequisites
- Node.js 20+
- PostgreSQL 16+ (or Docker)
- npm 9+

### 1. Database

```bash
# With Docker (easiest):
docker run -d --name cybereveryware-db \
  -e POSTGRES_DB=cybereveryware \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=devpassword \
  -p 5432:5432 postgres:16-alpine
```

### 2. Backend

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your database credentials and JWT secrets
node src/db/migrate.js             # Create all tables
node src/db/seed.js                # Load admin user + core course content (Modules 1-3)
node src/db/seed_module1_extra.js  # Add 8 expanded Module 1 lessons + 30 quiz questions
node src/db/seed_module1_nist.js   # Add NIST CSF 2.0 in-depth lesson + 5 quiz questions
npm run dev                        # Starts on port 4000
```

Default admin credentials (change immediately in production):
- Email: `admin@cybereveryware.com`
- Password: `Admin@Cyber2024!`

**Module 1 full lesson list after all seeds:**
1. What Is an NGO and How Do They Operate?
2. The Digitalization Shift and Its Security Implications
3. Why NGOs Are Targeted
4. Financial and Operational Constraints
5. The Kenya Data Protection Act (DPA) 2019
6. The NIST Cybersecurity Framework 2.0 for NGOs
7. What is Cybersecurity? Foundations and the CIA Triad
8. The Evolution of Cybersecurity: From Mainframes to AI
9. Cyber Threats and Threat Actors
10. Digital Transformation and the Modern Attack Surface
11. Understanding Organizations and Why They Are Targeted
12. Attacker Motivations: Why Organizations Are Attacked
13. Data Protection, Privacy, and Legal Responsibilities
14. Cybersecurity Case Studies and Lessons Learned
15. Introduction to Cybersecurity Frameworks: NIST CSF 2.0 in Depth

**Total Module 1 quiz questions after all seeds:** 40

### 3. Frontend

```bash
cd frontend
npm install
npm start    # Starts on port 3000, proxies /api to port 4000
```

Open: http://localhost:3000

---

## Production Deployment (Docker Compose)

```bash
# 1. Set environment variables
cp .env.example .env
# Edit .env — set strong values for DB_PASSWORD, JWT_SECRET, JWT_REFRESH_SECRET

# 2. Build and start
docker-compose up -d --build

# 3. Initialize database (first time only)
docker-compose exec backend node src/db/migrate.js
docker-compose exec backend node src/db/seed.js
docker-compose exec backend node src/db/seed_module1_extra.js
docker-compose exec backend node src/db/seed_module1_nist.js
```

Frontend: http://localhost:3000  
Backend API: http://localhost:4000  
Health check: http://localhost:4000/api/health

---

## Project Structure

```
cybereveryware/
├── backend/              Express API server
│   ├── src/
│   │   ├── server.js
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── validators/
│   │   ├── utils/
│   │   └── db/
│   └── Dockerfile
├── frontend/             React SPA
│   ├── src/
│   │   ├── App.js
│   │   ├── pages/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── utils/
│   │   └── styles/
│   ├── Dockerfile
│   └── nginx.conf
├── docs/
│   └── ENGINEERING_BIBLE.md    Full technical documentation
├── docker-compose.yml
└── .env.example
```

---

## Security Notes

Before production deployment:
1. Generate strong random secrets: `openssl rand -hex 64`
2. Set `NODE_ENV=production`
3. Configure TLS on your domain
4. Register with Kenya's ODPC at odpc.go.ke
5. Change admin password from the default
6. Review Content Security Policy in server.js for your domain

---

## Documentation

Full Engineering Bible: `docs/ENGINEERING_BIBLE.md`

Covers: Architecture, Database Design, API Reference, Security, Deployment, Compliance, Disaster Recovery, Permissions Matrix, and Future Roadmap.
