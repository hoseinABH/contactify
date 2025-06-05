# 📇 Contactify – SnappPay Frontend Assignment

This is a single-page application (SPA) built with **React**, **TypeScript**, and **Vite** for the SnappPay coding assignment. It allows users to manage their contact list with features like search, contact details, and tracking recently visited contacts.

## ⚙️ Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/hoseinABH/contactify.git
cd contactify
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the app

```bash
npm run dev
```
### 4. Run Tests

```bash
npm run test
```

The frontend will run on [http://localhost:5173](http://localhost:5173)


## 🐳 Run with Docker

### 1. Build the Docker Image

```bash
docker build --build-arg ENV=production -t contactify .
```

### 2. Run the Container

```bash
docker run -p 3000:80 contactify
```

- You can view the Dockerized frontend at [http://localhost:3000](http://localhost:3000).
- Run the backend APIs(modify .env.production if needed.).



