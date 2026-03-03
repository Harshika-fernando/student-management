# Deployment Guide
## EduTrack - Student Management System

**Version:** 1.0
**Date:** March 2026
**Target Platforms:** Heroku, AWS, DigitalOcean

---

## 1. Pre-Deployment Checklist

### 1.1 Development Environment Verification
- [ ] All tests passing (60/60)
- [ ] Code review completed
- [ ] No console errors or warnings
- [ ] Environment variables documented
- [ ] Dependencies updated to latest stable versions
- [ ] Database backups created

### 1.2 Production Readiness
- [ ] Production database configured
- [ ] API keys and secrets secured
- [ ] HTTPS certificate obtained
- [ ] Domain name registered
- [ ] Database connection string verified
- [ ] Static assets optimized
- [ ] Error logging configured

---

## 2. Environment Configuration

### 2.1 Environment Variables (.env)

Create a `.env` file in the backend directory:

```env
# Server Configuration
PORT=5000
NODE_ENV=production

# Database Configuration
DB_HOST=your_mysql_host
DB_PORT=3306
DB_NAME=student_db_prod
DB_USER=your_db_user
DB_PASSWORD=your_secure_password

# Security
JWT_SECRET=your_very_long_random_secret_key_here
JWT_EXPIRES_IN=24h

# CORS Configuration
CORS_ORIGIN=https://yourdomain.com

# Email (Optional)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASSWORD=your_app_password
```

### 2.2 Frontend Configuration

Update API endpoint in `frontend/index.html`:
```javascript
const API = 'https://yourdomain.com/api';  // Change from localhost:5000
```

---

## 3. Deployment Options

### 3.1 Option A: Heroku Deployment (Recommended for Quick Launch)

#### Step 1: Install Heroku CLI
```bash
npm install -g heroku
heroku login
```

#### Step 2: Create Heroku Application
```bash
heroku create your-app-name
heroku config:set NODE_ENV=production
```

#### Step 3: Add Database (MySQL Add-on)
```bash
heroku addons:create jawsdb:kitefin
# Get DB_URL from Heroku config
heroku config | grep JAWSDB_URL
```

#### Step 4: Set Environment Variables
```bash
heroku config:set JWT_SECRET=your_long_random_key
heroku config:set JWT_EXPIRES_IN=24h
heroku config:set DB_HOST=your_host
heroku config:set DB_NAME=your_db
heroku config:set DB_USER=your_user
heroku config:set DB_PASSWORD=your_pass
```

#### Step 5: Deploy Application
```bash
git init
git add .
git commit -m "Initial commit for EduTrack"
git push heroku main
```

#### Step 6: Run Migrations
```bash
heroku run npm run migrate
```

#### Step 7: Access Application
```
https://your-app-name.herokuapp.com
```

---

### 3.2 Option B: AWS EC2 Deployment (Scalable)

#### Step 1: Launch EC2 Instance
- AMI: Ubuntu 20.04 LTS
- Instance Type: t2.micro (free tier) or t3.small (production)
- Storage: 20GB EBS
- Security Group: Allow SSH (22), HTTP (80), HTTPS (443)

#### Step 2: Connect and Install Dependencies
```bash
# Connect to instance
ssh -i "your-key.pem" ubuntu@your-instance-ip

# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_16.x | sudo -E bash -
sudo apt install -y nodejs

# Install MySQL Client
sudo apt install -y mysql-client

# Install PM2 (Process Manager)
sudo npm install -g pm2
```

#### Step 3: Clone Repository
```bash
git clone https://github.com/yourusername/student-management.git
cd student-management/backend
```

#### Step 4: Install Backend Dependencies
```bash
npm install
```

#### Step 5: Configure Environment
```bash
nano .env
# Add your production variables
```

#### Step 6: Start Application with PM2
```bash
pm2 start index.js --name "edutrack-api"
pm2 startup
pm2 save
```

#### Step 7: Install Nginx (Reverse Proxy)
```bash
sudo apt install -y nginx

# Edit nginx config
sudo nano /etc/nginx/sites-available/default
```

**Nginx Configuration:**
```nginx
server {
    listen 80 default_server;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
sudo systemctl restart nginx
```

#### Step 8: Enable HTTPS (SSL Certificate)
```bash
# Install Certbot
sudo apt install -y certbot python3-certbot-nginx

# Get SSL Certificate
sudo certbot --nginx -d your-domain.com

# Auto-renewal setup (automatic)
```

#### Step 9: Verify Deployment
```bash
# Check API
curl https://your-domain.com/api/students/stats/summary

# Check logs
pm2 logs
```

---

### 3.3 Option C: DigitalOcean App Platform (Easiest)

#### Step 1: Create DigitalOcean Account
- Sign up at https://www.digitalocean.com
- Connect GitHub repository

#### Step 2: Create App
- Click "Create" → "Apps"
- Select GitHub repository
- Choose Branch: main

#### Step 3: Configure App
- **Backend Service:**
  - Name: edutrack-api
  - Source: backend/
  - Build: npm install
  - Run: npm start
  - Environment: Node.js

- **Database:**
  - Create MySQL cluster
  - 1GB RAM, 1vCPU (minimum)

#### Step 4: Set Environment Variables
```
PORT=5000
DB_HOST=<your-mysql-host>
DB_NAME=student_db
DB_USER=doadmin
DB_PASSWORD=<your-password>
JWT_SECRET=your-secret-key
CORS_ORIGIN=https://your-domain.com
```

#### Step 5: Deploy
- Click "Deploy App"
- Wait for deployment to complete
- Access via provided domain

---

## 4. Database Setup

### 4.1 Create Production Database
```bash
mysql -h your_host -u your_user -p
```

```sql
CREATE DATABASE student_db_prod;
USE student_db_prod;

-- Tables will be auto-created by Sequelize with:
-- { alter: true } in production
```

### 4.2 Initialize Database Schema
```bash
# Run migrations/sync
npm run migrate
```

### 4.3 Seed Test Data
```bash
# Import CSV template into production
node scripts/seedDatabase.js
```

---

## 5. Frontend Deployment

### 5.1 Deploy Static Files

#### Option A: Using Surge.sh (Simple)
```bash
npm install -g surge
cd frontend
surge . your-domain.surge.sh
```

#### Option B: Using GitHub Pages
```bash
# Create gh-pages branch
git checkout -b gh-pages
git push origin gh-pages

# Update package.json
"homepage": "https://yourusername.github.io/student-management"
```

#### Option C: Using Same Server (Recommended)
```bash
# Copy frontend to server
scp -r ./frontend/* ubuntu@your-server:/var/www/html/
```

---

## 6. SSL/Security Configuration

### 6.1 Enable HTTPS
- Use Let's Encrypt (Free)
- Install Certbot
- Auto-renew certificates

### 6.2 Security Headers
```nginx
add_header X-Frame-Options "SAMEORIGIN" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-XSS-Protection "1; mode=block" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
```

### 6.3 HTTPS Redirect
```nginx
server {
    listen 80;
    server_name your-domain.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    # SSL config here
}
```

---

## 7. Database Backup Strategy

### 7.1 Automated Daily Backups
```bash
# Create backup script
#!/bin/bash
BACKUP_DIR="/home/ubuntu/backups"
DATE=$(date +%Y%m%d_%H%M%S)

mysqldump -h $DB_HOST -u $DB_USER -p$DB_PASSWORD $DB_NAME > $BACKUP_DIR/backup_$DATE.sql

# Keep only last 7 days
find $BACKUP_DIR -name "backup_*.sql" -mtime +7 -delete
```

### 7.2 Schedule with Cron
```bash
crontab -e
# Add: 0 2 * * * /path/to/backup_script.sh
```

---

## 8. Monitoring & Logging

### 8.1 Error Logging
```javascript
// backend/middleware/errorHandler.js
const errorHandler = (err, req, res, next) => {
  console.error('[ERROR]', new Date().toISOString(), err.message);

  // Log to file or service
  logToFile(err);

  res.status(500).json({ error: 'Server error' });
};
```

### 8.2 Application Performance Monitoring
```bash
# Install APM
npm install elastic-apm-node

# Initialize in index.js
var apm = require('elastic-apm-node').start();
```

### 8.3 Uptime Monitoring
- Use UptimeRobot.com (free monitoring)
- Configure alerts for downtime
- Monitor API response times

---

## 9. Performance Optimization

### 9.1 Database Optimization
```sql
-- Add indexes for frequently queried columns
CREATE INDEX idx_student_id ON student(studentId);
CREATE INDEX idx_email ON student(email);
CREATE INDEX idx_course ON student(course);
CREATE INDEX idx_status ON student(status);
```

### 9.2 Caching Strategy
```javascript
// Cache student lists for 5 minutes
const sendStudents = async (req, res) => {
  const cacheKey = generateCacheKey(req.query);
  const cached = getFromCache(cacheKey);

  if (cached) return res.json(cached);

  const students = await Student.findAll();
  setCache(cacheKey, students, 5 * 60);
  res.json(students);
};
```

### 9.3 Compression
```javascript
const compression = require('compression');
app.use(compression());
```

---

## 10. Post-Deployment Verification

### 10.1 Smoke Testing Checklist
- [ ] Application loads without errors
- [ ] Login page displays correctly
- [ ] Can login with admin/admin123
- [ ] Dashboard stats display
- [ ] Can view all students
- [ ] Search functionality works
- [ ] Filter functionality works
- [ ] Can add a new student
- [ ] Can edit a student
- [ ] Can delete a student (with confirmation)
- [ ] CSV import works
- [ ] Pagination works
- [ ] Sorting works
- [ ] Logout works
- [ ] Error messages display correctly

### 10.2 API Testing
```bash
# Test API endpoints
curl https://your-domain.com/api/students/stats/summary -H "Authorization: Bearer $TOKEN"
curl https://your-domain.com/api/students -H "Authorization: Bearer $TOKEN"
```

### 10.3 Database Verification
```bash
mysql -h your_host -u user -p student_db_prod -e "SELECT COUNT(*) FROM student;"
```

---

## 11. Rollback Plan

### 11.1 If Deployment Fails
```bash
# revert to previous version
pm2 restart edutrack-api
# or
heroku rollback

# Check logs
pm2 logs
heroku logs --tail
```

### 11.2 Database Rollback
```bash
# Restore from backup
mysql -h host -u user -p database < backup_YYYYMMDD.sql
```

---

## 12. Cost Estimation (Monthly)

| Service | Tier | Cost |
|---------|------|------|
| **Heroku** | Basic | $50-100 |
| **AWS EC2** | t3.small | $15-20 |
| **DigitalOcean** | App Platform | $12-20 |
| **MySQL Database** | Managed | $15-30 |
| **SSL Certificate** | Let's Encrypt | FREE |
| **Domain** | .com | $10-12 |
| **CDN** | Cloudflare Free | FREE |
| **Monitoring** | Datadog | FREE (limited) |

**Total Estimated: $50-100/month**

---

## 13. Production Checklist

- [ ] All tests passing
- [ ] Code reviewed and approved
- [ ] Security vulnerabilities fixed
- [ ] Database backed up
- [ ] SSL certificate installed
- [ ] Environment variables set
- [ ] Logging configured
- [ ] Monitoring enabled
- [ ] Backup strategy implemented
- [ ] Load balancer configured (if needed)
- [ ] CDN configured (if needed)
- [ ] Analytics enabled
- [ ] Error tracking setup
- [ ] Documentation updated

---

## 14. Support & Maintenance

### 14.1 Regular Tasks
- Daily: Check logs and uptime
- Weekly: Review performance metrics
- Monthly: Security updates
- Quarterly: Full system audit

### 14.2 Emergency Contacts
- **DevOps:** [Phone]
- **Database Admin:** [Phone]
- **Security:** [Phone]

### 14.3 Incident Response
1. **Alert received** → Check dashboards
2. **Verify issue** → Test critical paths
3. **Root cause** → Check logs
4. **Fix** → Deploy hotfix or rollback
5. **Notify** → Inform stakeholders
6. **Post-mortem** → Document lessons learned

---

## 15. References

- Heroku Docs: https://devcenter.heroku.com/
- AWS Deployment: https://docs.aws.amazon.com/
- DigitalOcean: https://www.digitalocean.com/docs/
- Node.js Production: https://nodejs.org/en/docs/guides/nodejs-docker-webapp/
- MySQL Best Practices: https://dev.mysql.com/doc/

---

## Sign-Off

**Prepared By:** DevOps Team
**Reviewed By:** Technical Lead
**Approved By:** Project Manager
**Date:** March 2026
