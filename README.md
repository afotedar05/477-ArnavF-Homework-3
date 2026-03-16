# Homework 3 - Secure Login Form and OWASP Juice Shop Analysis

## Overview
This project was created for Homework 3 and focuses on basic web security concepts inspired by OWASP Juice Shop. The assignment has three parts: designing a secure feature, implementing a simple login form, and testing a vulnerability on a web form. The goal is to understand common security risks such as SQL Injection, Cross-Site Scripting (XSS), and authentication bypass, while also learning how secure coding practices can reduce those risks.

## Project Files
- `server.js` - Express backend for handling login requests
- `index.html` - Front-end login form
- `script.js` - Client-side JavaScript validation and form submission
- `README.md` - Project documentation

## Features
This project includes:
- Email and password login form
- Client-side validation
- Server-side validation
- Password hashing with bcrypt
- Example secure login flow
- Basic Express server setup

## Technologies Used
- HTML
- JavaScript
- Node.js
- Express
- bcrypt
- cors

## How to Run the Project

### 1. Install dependencies
Open the terminal in the project folder and run:

```bash
npm init -y
npm install express bcrypt cors