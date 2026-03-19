
---

# 🚀 Judge0 CE v1.13.1 Setup Guide

This guide explains how to install and run **Judge0 CE** — an open-source online code execution system — using Docker on Ubuntu.

---

# 📌 Overview

**Judge0 CE** is a scalable API for compiling and running code in multiple programming languages. It uses:

* **Docker** → container orchestration
* **Redis** → job queue
* **PostgreSQL** → database
* **Workers** → execute code securely

---

# ⚙️ System Requirements

* OS: **Ubuntu 22.04 (recommended)**
* Docker & Docker Compose installed
* Root or sudo access

---

# 🔧 Step 1: Configure GRUB (IMPORTANT)

Judge0 requires **cgroups v1**, while Ubuntu 22.04 uses **cgroups v2 by default**.

### Edit GRUB config:

```bash
sudo nano /etc/default/grub
```

Find:

```bash
GRUB_CMDLINE_LINUX=""
```

Update it:

```bash
GRUB_CMDLINE_LINUX="systemd.unified_cgroup_hierarchy=0"
```

> ⚠️ If already contains values (e.g., `quiet splash`), append instead of replacing.

---

### Apply changes:

```bash
sudo update-grub
sudo reboot
```

---

# 🐳 Step 2: Install Docker & Docker Compose

```bash
sudo apt update
sudo apt install docker.io docker-compose -y
sudo systemctl enable docker
sudo systemctl start docker
```

Verify:

```bash
docker --version
docker-compose --version
```

---

# 📦 Step 3: Download Judge0

```bash
wget https://github.com/judge0/judge0/releases/download/v1.13.1/judge0-v1.13.1.zip
unzip judge0-v1.13.1.zip
cd judge0-v1.13.1
```

---

# 🔐 Step 4: Configure Environment

Open config file:

```bash
nano judge0.conf
```

---

## Set Redis Password

```env
REDIS_PASSWORD=your_strong_password
```

---

## Set PostgreSQL Password

```env
POSTGRES_PASSWORD=your_strong_password
```

> 🔑 Use strong random passwords (recommended for production)

---

# 🚀 Step 5: Start Services

## Start database and Redis first:

```bash
docker compose up -d db redis
```

Wait:

```bash
sleep 10
```

---

## Start remaining services:

```bash
docker compose up -d
```

Wait again:

```bash
sleep 5
```

---

# 🌐 Step 6: Access API

Open in browser:

```
http://<YOUR_SERVER_IP>:2358/docs
```

This opens Swagger UI where you can test API endpoints.

---

# 🧪 Step 7: Test Setup (cURL Example)

```bash
curl -X POST "http://localhost:2358/submissions?base64_encoded=false&wait=true" \
-H "Content-Type: application/json" \
-d '{
  "source_code": "console.log(\"Hello Judge0\")",
  "language_id": 63
}'
```

---

## ✅ Expected Output

```json
{
  "stdout": "Hello Judge0\n",
  "status": {
    "id": 3,
    "description": "Accepted"
  }
}
```

---

# 🧠 Language IDs

| Language   | ID |
| ---------- | -- |
| C++        | 54 |
| Java       | 62 |
| JavaScript | 63 |
| Python     | 71 |

---

# 🏗️ Architecture

```
Client → Judge0 API → Redis Queue → Workers → PostgreSQL
```

* API receives code
* Redis queues job
* Workers execute code
* Results stored in DB

---

# ⚠️ Common Issues & Fixes

## ❌ Redis AUTH Error

```
ERR AUTH called without any password configured
```

### Fix:

* Ensure `REDIS_PASSWORD` is set in `judge0.conf`
* Ensure Redis uses `--requirepass`
* Restart with:

```bash
docker-compose down -v
docker-compose up -d
```

---

## ❌ Containers not running

```bash
docker ps
```

---

## ❌ Logs debugging

```bash
docker-compose logs
```

---

## ❌ API not accessible

* Check port `2358`
* Verify firewall settings

---

# 🔄 Useful Commands

### Stop all services:

```bash
docker-compose down
```

### Restart clean:

```bash
docker-compose down -v
docker-compose up -d
```

---

# 💡 Use Cases

* Online code compiler (like LeetCode)
* Coding platforms
* Backend for coding contests
* Educational tools

---

# ✅ Conclusion

After completing all steps:

* Judge0 API is running
* Code execution pipeline is functional
* You can integrate it into your apps

---