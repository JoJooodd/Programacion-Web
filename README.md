# 📁 Web Programming 💻

## Backend (Django)

### General View
![Backend General View](/docs/screenshot-backend-generalview.png)

### Warning
![Backend Warnings](/docs/screenshot-backend-warning1.png)

---

## Frontend (Next.js)

### Stuck
The analysis started but got stuck during TypeScript processing.
This behavior was documented as part of the task.
![Frontend General View](/docs/screenshot-frontend-stuck.png)

## Main Commands Used

```bash
# Start SonarQube and PostgreSQL
docker compose up -d

# Run backend (Python) analysis
pysonar --sonar-host-url=http://localhost:9000 --sonar-token=<backend-token> --sonar-project-key=backend

# Run frontend (Next.js) analysis
sonar -Dsonar.host.url=http://localhost:9000 -Dsonar.token=<frontend-token> -Dsonar.projectKey=frontend
```

## 👨‍💻 Author
- **Name:** Josué Bautista  
- **Course:** Web Programming  
- **Institution:** [Universidad Rafael Landívar](https://principal.url.edu.gt/)