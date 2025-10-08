# 📁 Web Programming 💻

# HW-06  
## Docker Images  
### Steps to run the application

1. **Build containers**
   ```bash
   docker compose build
   ```

2. **Run containers**
   ```bash
   docker compose up -d
   ```

3. **Verify that everything is running**
   ```bash
   docker ps
   ```

4. **Apply database migrations**
   ```bash
   docker compose exec web python manage.py migrate
   ```

Once all steps are complete, open your browser and go to:  
http://localhost:8000/

---

## 👨‍💻 Author

- **Name:** Josué Bautista  
- **Course:** Web Programming  
- **Institution:** [Universidad Rafael Landívar](https://principal.url.edu.gt/)