# StepCraft

**A comprehensive platform for creating, managing, and sharing step-by-step guides and tutorials.**

StepCraft is a modern, full-stack web application built with Laravel and Vue.js that empowers users to create detailed, interactive guides with structured steps. Perfect for documentation, tutorials, training materials, and knowledge sharing.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Installation](#installation)
- [Usage](#usage)
- [API Documentation](#api-documentation)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

- **Guide Management**: Create, edit, and delete comprehensive guides
- **Step Organization**: Structure guides with detailed, sequential steps
- **User Authentication**: Secure authentication via Laravel Sanctum
- **CORS Support**: Full cross-origin resource sharing for API
- **Responsive Admin Panel**: Modern Vue.js admin interface
- **RESTful API**: Complete REST API for guide and step management
- **Database Migrations**: Automated database schema management
- **Testing**: Comprehensive test suite included

## 🛠 Tech Stack

### Backend
- **Laravel 13.8** - Modern PHP framework
- **Laravel Sanctum** - API token authentication
- **MySQL/SQLite** - Database support
- **PHPUnit** - Testing framework

### Frontend
- **Vue.js 3** - Progressive JavaScript framework
- **Vue Router 4** - Client-side routing
- **Pinia** - State management
- **Axios** - HTTP client
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Fast build tool

## 📁 Project Structure

```
StepCraft/
├── adminStepCraft/
│   └── stepcraft-admin/          # Vue.js Admin Dashboard
│       ├── src/
│       │   ├── components/       # Reusable Vue components
│       │   ├── views/            # Page components
│       │   ├── router/           # Vue Router configuration
│       │   ├── stores/           # Pinia state management
│       │   ├── api/              # API service layer
│       │   ├── App.vue           # Root component
│       │   └── main.js           # Application entry point
│       ├── vite.config.js        # Vite configuration
│       └── package.json          # Frontend dependencies
│
└── stepcraft-api/                # Laravel Backend API
    ├── app/
    │   ├── Http/
    │   │   ├── Controllers/      # API controllers
    │   │   └── Requests/         # Form request validation
    │   ├── Models/               # Eloquent models (Guide, Step, User)
    │   └── Policies/             # Authorization policies
    ├── database/
    │   ├── migrations/           # Database schema
    │   ├── factories/            # Model factories for testing
    │   └── seeders/              # Database seeders
    ├── routes/
    │   └── api.php               # API routes
    ├── tests/
    │   ├── Feature/              # Feature tests
    │   └── Unit/                 # Unit tests
    ├── config/                   # Application configuration
    ├── bootstrap/                # Application bootstrap
    ├── public/                   # Public assets
    ├── storage/                  # Logs and cache
    ├── composer.json             # Backend dependencies
    └── artisan                   # Laravel CLI tool
```

## 🚀 Getting Started

### Prerequisites

- **PHP 8.3+**
- **Node.js 18+** and npm
- **Composer**
- **MySQL** or SQLite

### Installation

#### 1. Clone the Repository

```bash
git clone https://github.com/ghribiasma11/stepcraft.git
cd StepCraft
```

#### 2. Setup Backend (Laravel API)

```bash
cd stepcraft-api

# Install PHP dependencies
composer install

# Copy environment file
cp .env.example .env

# Generate application key
php artisan key:generate

# Create database and run migrations
php artisan migrate

# (Optional) Seed the database
php artisan db:seed

# Start the development server
php artisan serve
```

The API will be available at `http://localhost:8000`

#### 3. Setup Frontend (Vue.js Admin)

```bash
cd ../adminStepCraft/stepcraft-admin

# Install npm dependencies
npm install

# Start development server
npm run dev
```

The admin panel will be available at `http://localhost:5173`

## 📖 Usage

### Backend API

The backend provides a RESTful API for managing guides and steps:

**Base URL**: `http://localhost:8000/api`

#### Available Endpoints

```
# Guides
GET    /guides              - List all guides
POST   /guides              - Create a new guide
GET    /guides/:id          - Get a specific guide
PUT    /guides/:id          - Update a guide
DELETE /guides/:id          - Delete a guide

# Steps
GET    /guides/:id/steps    - List steps for a guide
POST   /guides/:id/steps    - Create a step
PUT    /steps/:id           - Update a step
DELETE /steps/:id           - Delete a step
```

### Frontend Admin Panel

Access the admin panel at `http://localhost:5173` to:
- Create and manage guides
- Organize steps within guides
- Edit guide details
- View and manage user permissions

## 🔧 Development

### Running Tests (Backend)

```bash
cd stepcraft-api

# Run all tests
php artisan test

# Run specific test file
php artisan test tests/Feature/GuideStepTest.php

# Generate code coverage
php artisan test --coverage
```

### Building for Production

#### Frontend Build

```bash
cd adminStepCraft/stepcraft-admin
npm run build
```

#### Backend Production Setup

```bash
cd stepcraft-api

# Optimize for production
php artisan optimize
php artisan config:cache
php artisan route:cache

# Compile frontend assets
npm run build
```

## 📚 API Documentation

### Authentication

The API uses Laravel Sanctum for token-based authentication. Include the token in your requests:

```bash
Authorization: Bearer YOUR_API_TOKEN
```

### Example Request

```bash
curl -X GET http://localhost:8000/api/guides \
  -H "Authorization: Bearer your_token_here" \
  -H "Accept: application/json"
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 📧 Contact

For questions or support, please contact:
- **GitHub**: [@ghribiasma11](https://github.com/ghribiasma11)
- **Email**: asmaghribi11@gmail.com

---

**Happy Guide Creating! 🎯**
