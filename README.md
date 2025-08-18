# 🍽️ Local Food Waste Reduction Platform — Frontend

A fully responsive MERN-stack frontend built with React, TailwindCSS, and TanStack Query. Users can browse food donations, request charity roles via Stripe, and interact with restaurants, charities, and admins through intuitive dashboards.

---

## 🌐 Live Site

Check out the live version of the project here:  
[Reduce Food Waste Platform](http://reducefoodwasteplatform.surge.sh)



## 💻 GitHub Repository

* **Client Side:** \[[GitHub Client Repo Link](https://github.com/Jakia123sultana/food_waste_reduction)]

---

## 🚀 Key Features (Frontend Only)

1. **Role-Based Dashboard Routes**: Dynamic dashboard routes for Users, Restaurants, Charities, and Admins.
2. **Stripe Integration UI**: Secure and sleek donation/payment form using Stripe Elements.
3. **Donation Listings**: Filtered, verified donations displayed with responsive card layouts.
4. **Donation Favorites**: Save/unsave donations with real-time UI feedback.
5. **Charity Role Request Form**: Interactive Stripe form with validation and status display.
6. **CRUD Feedback**: SweetAlert2 and React Toastify integrated for success/error states.
7. **Review System UI**: Add, view, and delete reviews with styled modal and timestamp.
8. **Admin Controls UI**: Feature donation cards, manage roles, approve/reject requests.
9. **Secure Route Protection**: JWT-based protected routes with token validation.
10. **Responsive Design**: Mobile-first layouts, grid systems, and dark/light support.
11. **Donation Analytics UI**: Charts via Recharts to visualize donation stats.
12. **Firebase Auth**: Login/registration with email or Google.

---

## 🧰 Tech Stack

* **React** (with Hooks & Router)
* **Tailwind CSS + DaisyUI**
* **TanStack Query**
* **Stripe Elements (React)**
* **Framer Motion**
* **SweetAlert2 / React Toastify**
* **Firebase Authentication**
* **Recharts (for analytics)**

---

## 📁 Folder Structure (Frontend)

```
src/
├── Authentication/       # Login, Register components
├── Dashboard/            # Role-based dashboard components
├── Forbidden/            # Access denied pages
├── Provider/             # AuthContext or other providers
├── assets/               # Images, icons, etc.
├── components/           # Reusable UI components
├── firebase/             # Firebase config and setup
├── hooks/                # Custom React hooks (useAuth, useAxiosSecure, etc.)
├── layouts/              # Layout components (e.g., Main, Dashboard layout)
├── router/               # React Router configurations
├── App.css               # App-wide CSS
├── App.jsx               # Main App component
├── ComunityStories.jsx   # Standalone stories page
├── index.css             # Global styles (Tailwind config, etc.)
└── main.jsx              # Entry point (ReactDOM.render)

```

## 📦 Dependencies

The project uses the following main dependencies:

- **React** – Frontend UI library  
- **Tailwind CSS** – Utility-first CSS framework for styling  
- **DaisyUI** – Tailwind CSS component library  
- **Firebase** – Backend services including authentication and database  
- **React Router DOM** – Client-side routing  
- **Axios** (if used) – For HTTP requests  
- **Vite** – Build tool and development server  






## 🧪 Tested Features (Frontend)

* [x] Private route protection after reload
* [x] Stripe payment form renders and submits
* [x] Toasts and alerts after actions (CRUD)
* [x] Dashboard routes render based on user role
* [x] All pages are mobile-friendly

---

## 📝 Notes

* All protected routes persist via token handling.
* No dummy content; all modals, alerts, and forms are functional.
* Uses Axios interceptors for secure API calls.

---

> Built with ❤️ using React + Tailwind to empower local communities and reduce food waste.

---
## 🔧 Installation & Setup Instructions

Follow these steps to run the Food Waste Reduction project locally on your machine.

### 1. Clone the repository  
```bash
git clone https://github.com/Jakia123sultana/food_waste_reduction.git
cd food_waste_reduction
npm install
npm run dev



