# Civic Guardian 2.0 🚀  

Civic Guardian is a platform that enables citizens to report civic issues with location, photos, and descriptions. Issues are classified, stored with geospatial data (PostGIS), and displayed on an interactive dashboard. Admins can resolve issues and citizens can verify resolutions.  

---

## 🔧 Tech Stack  

- **Backend**: FastAPI + SQLAlchemy + PostGIS  
- **Database**: PostgreSQL + PostGIS  
- **Frontend**: HTML/JS (Leaflet for maps) served from `/static`  
- **Storage**: Local (prototype) / Cloudinary (future plan)  
- **Deployment**: Render (planned)  

---

## ⚙️ Setup Instructions  

### 1. Clone the Repository  
```bash
git clone https://github.com/YOUR-USERNAME/civic-guardian.git
cd civic-guardian
```

### 2. Create & Activate Virtual Environment  
```bash
python -m venv venv
# On Windows
venv\Scripts\activate
# On Linux/Mac
source venv/bin/activate
```

### 3. Install Dependencies  
```bash
pip install -r requirements.txt
```

### 4. Setup PostgreSQL + PostGIS  

1. Make sure PostgreSQL is installed and running.  
2. Open `psql` shell and create the database:  
   ```sql
   CREATE DATABASE civic_guardian;
   \c civic_guardian
   CREATE EXTENSION postgis;
   ```
3. Create a user (if not already):  
   ```sql
   CREATE USER civic_user WITH PASSWORD 'yourpassword';
   GRANT ALL PRIVILEGES ON DATABASE civic_guardian TO civic_user;
   ```

### 5. Configure Database URL  

In `.env` (create if not present):  
```
DATABASE_URL=postgresql+psycopg2://civic_user:yourpassword@localhost:5432/civic_guardian
```

### 6. Run Backend  

```bash
uvicorn main:app --reload
```

FastAPI docs will be available at:  
👉 [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)  

---

## 🌐 Frontend  

1. Open `http://127.0.0.1:8000/static/complaints.html` in your browser.  
   - This fetches live complaint data from `/complaints/all`.  
2. Citizens will be able to:  
   - Submit complaints (form coming soon)  
   - View all complaints on a table/map  
3. Admins will have their dashboard at:  
   - `/static/admin.html` (to be built)  

---

## 📂 Project Structure  

```
civic_guardian/
│── main.py               # FastAPI entrypoint
│── models.py             # Database models
│── database.py           # DB connection
│── routers/complaints.py # Complaints API routes
│── static/               # Frontend files (HTML, CSS, JS)
│── uploads/              # Uploaded images
│── requirements.txt      # Dependencies
```

---

## ✅ Next Steps  

- [ ] Build citizen complaint submission form with location + image upload  
- [ ] Add Leaflet map integration for complaint visualization  
- [ ] Create Admin Dashboard for complaint resolution  
- [ ] Enable Cloudinary integration for image storage  

---

## 👨‍💻 Contributors  

Team **Expansive Innovators** ✨  
