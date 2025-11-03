# 🍴 Fastor React.js Assignment

A Progressive Web Application (PWA) built using **React.js** and **CSS** for the **Fastor Frontend Developer Final Round**.

The app simulates a mobile-based authentication flow, displays a list of nearby restaurants, and allows users to superimpose the Fastor logo on restaurant images — complete with a share functionality using the **Web Share API**.

---

## 🚀 Features

### 🔐 Authentication Flow
- **Login screen**: Enter your mobile number (dummy login)
- **OTP verification screen**: Enter hardcoded OTP `123456`
- Stores authentication status in `localStorage`
- Redirects user to the restaurant list upon success

### 🍽️ Restaurant Listing
- Displays a list of nearby restaurants (mock data)
- Each restaurant card shows:
  - Name  
  - Rating  
  - Address  
  - Restaurant image  
- Clicking a restaurant navigates to its detailed view

### 🖼️ Image Superimposing (Canvas)
- On the detail page, the selected restaurant’s image is drawn on an HTML `<canvas>`
- The **Fastor logo** is superimposed in the center of the image
- Uses the **HTML Canvas API**

### 📤 Web Share API
- User can share the generated image directly via supported apps (on mobile or desktop)
- Converts canvas to a PNG and shares as a file

### 🧭 Global Header
- Displays the app name and a **Logout** button  
- Present on all pages except login and OTP  
- Clicking “Logout” clears the session and redirects to login

---

## 🛠️ Tech Stack

| Category           | Technology                                  |
|--------------------|---------------------------------------------|
| Framework          | React.js (CRA)                              |
| Routing            | react-router-dom                            |
| State Management   | useState, useEffect                         |
| Styling            | CSS                                         |
| Image Manipulation | HTML Canvas API                             |
| Sharing            | Web Share API                               |
| Mock API           | Local JavaScript array (simulated REST API) |

---

## 📁 Folder Structure

```
fastor-reactjs-assignment/
│
├── src/
│ ├── api/
│ │ ├── mockData.js # Mock restaurant data
│ │ └── apiService.js # Simulated data fetching
│ │
│ ├── components/
│ │ ├── Header.jsx
│ │ └── RestaurantCard.jsx
│ │
│ ├── pages/
│ │ ├── Login.jsx
│ │ ├── Otp.jsx
│ │ ├── RestaurantList.jsx
│ │ └── RestaurantDetail.jsx
│ │
│ ├── styles/
│ │ ├── Header.css
│ │ ├── Login.css
│ │ ├── Otp.css
│ │ ├── RestaurantList.css
│ │ └── RestaurantDetail.css
│ │
│ ├── App.js
│ ├── index.js
│ └── index.css
│
└── package.json
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/RohitRaparthi/fastor-reactjs-assignment.git
cd fastor-react-assignment
```

### 2️⃣ Install Dependencies

```bash
Copy code
npm install
```
### 3️⃣ Run the App
```bash
Copy code
npm start
```
It will start the development server on http://localhost:3000

---

## 👨‍💻 Author

**Rohit Raparthi**  
📧 [rohit.raparthi2003@gmail.com](mailto:rohit.raparthi2003@gmail.com)  
💼 [LinkedIn](https://www.linkedin.com/in/rohit-raparthi/) / [GitHub](https://github.com/RohitRaparthi/)