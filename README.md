Rice Management System (RMS)
 
Project Overview
The Rice Management System (RMS) is a full-stack web application designed to simplify the management of rice varieties and their information. The system provides separate modules for customers and owners, allowing owners to manage rice products while customers can browse the available rice varieties.

The application is built with a modern technology stack using **Angular** for the frontend and **Spring Boot** for the backend, communicating through REST APIs.

Features

Customer
- User Registration
- User Login with JWT Authentication
- Browse available rice varieties
- View rice details
- Responsive user interface

Owner
- Owner Registration
- Owner Login
- Add new rice varieties
- Upload rice images
- Manage rice information
- View owner dashboard

Authentication

- JWT (JSON Web Token) Authentication
- Role-based access (Customer & Owner)
- Secure REST APIs
- Password encryption

---

## 🛠️ Technologies Used

### Frontend
- Angular
- TypeScript
- HTML
- SCSS
- Angular Material / NG-ZORRO

### Backend
- Spring Boot
- Spring Security
- Spring Data JPA
- Hibernate
- JWT Authentication
- Maven

### Database
- MySQL

### Tools
- Visual Studio Code
- IntelliJ IDEA
- Postman
- Git
- GitHub

---

## 📂 Project Structure

```
Project-RMS
│
├── RMS-Frontend
│   ├── src
│   ├── assets
│   ├── angular.json
│   └── package.json
│
├── RMS-Backend
│   ├── src
│   ├── pom.xml
│   └── application.properties
│
└── README.md
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/your-username/Project-RMS.git
```

---

### Backend Setup

```bash
cd RMS-Backend
```

Configure MySQL in `application.properties`.

Run the Spring Boot application.

---

### Frontend Setup

```bash
cd RMS-Frontend
npm install
ng serve
```

Open:

```
http://localhost:4200
```

---

## 📸 Screenshots

You can add screenshots of:

- Home Page
- Login Page
- Registration Page
- Customer Dashboard
- Owner Dashboard
- Browse Rice Page
- Add Rice Page

---

## 🔮 Future Enhancements

- Shopping Cart
- Online Payment Integration
- Order Management
- Rice Inventory Management
- Search & Filter
- Email Notifications
- Customer Reviews
- Admin Dashboard
- Sales Reports
- Invoice Generation

---

## 👨‍💻 Author

**Your Name**

GitHub: https://github.com/your-username

---

## 📜 License

This project is developed for learning and educational purposes.
