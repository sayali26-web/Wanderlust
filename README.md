# 🏨 Wanderlust – Hotel Booking & Listing Platform

A full-stack hotel listing and booking platform inspired by Airbnb. Wanderlust allows users to explore accommodation listings, create and manage their own properties, upload images, and share reviews.

🌐 **Live Demo:** https://wanderlust-coap.onrender.com

📂 **GitHub Repository:** https://github.com/sayali26-web/Wanderlust

---

## ✨ Features

- **User Authentication:** Secure user registration and login.
- **Authorization:** Only listing owners can edit or delete their listings.
- **Property Management:** Create, view, edit, and delete hotel listings.
- **Image Upload:** Upload and manage property images using Cloudinary.
- **Reviews & Ratings:** Users can add and delete reviews.
- **Responsive Design:** User-friendly interface for different screen sizes.
- **Form Validation:** Validate user input before submitting forms.
- **Error Handling:** Handle application errors with custom error pages.
- **Flash Messages:** Display success and error notifications.

---

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | HTML, CSS, Bootstrap, JavaScript, EJS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | Passport.js |
| Image Storage | Cloudinary |
| Session Management | Express-session, Connect-Mongo |
| Architecture | MVC Architecture |
| Deployment | Render |
| Version Control | Git, GitHub |

---

## 📸 Screenshots

Screenshots of the application will be added here.

| Home Page | Property Listings |
|---|---|
| Add Screenshot | Add Screenshot |

| Login Page | Listing Details |
|---|---|
| Add Screenshot | Add Screenshot |

---

## 📂 Project Structure

```text
Wanderlust/
│
├── controllers/
├── models/
├── routes/
├── views/
├── public/
├── middleware/
├── utils/
├── init/
│
├── app.js
├── package.json
├── package-lock.json
└── README.md
```

---

## ⚙️ Installation & Setup

Follow these steps to run the project locally.

**1. Clone the repository**

```bash
git clone https://github.com/sayali26-web/Wanderlust.git
```

**2. Navigate to the project directory**

```bash
cd Wanderlust
```

**3. Install dependencies**

```bash
npm install
```

**4. Configure environment variables**

Create a `.env` file in the root directory.

Add the following variables:

```env
ATLASDB_URL=your_mongodb_connection_string
SECRET=your_session_secret
CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret
```

**5. Start the application**

```bash
node app.js
```

**6. Open in your browser**

```text
http://localhost:8080
```

---

## 🎯 Key Learning Outcomes

- Developed a full-stack web application using Node.js and Express.js.
- Implemented user authentication and authorization.
- Built CRUD functionality for property listings and reviews.
- Integrated MongoDB for database management.
- Integrated Cloudinary for image uploads.
- Implemented MVC architecture and RESTful routing.
- Deployed the application using Render.

---

## 👩‍💻 Author

**Sayali Mahendra Jatar**

- LinkedIn: https://www.linkedin.com/in/sayalijatar
- GitHub: [sayali26-web](https://github.com/sayali26-web)

---

⭐ If you find this project interesting, feel free to explore the repository!
