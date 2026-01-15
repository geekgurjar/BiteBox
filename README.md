# BiteBox

**BiteBox** — A working food-tech startup web app for ordering customizable meals and delivery. Built for students and working professionals who want affordable, customizable meal options and quick delivery.

---

## 🏆 Achievement – Ideathon 2025 Winner

**BiteBox won First Position at Ideathon 2025**, recognizing the project’s innovation, feasibility, and real-world impact in the food-tech and campus delivery space.

The solution was appreciated for:
- Solving daily meal-access problems for students
- Offering customizable and affordable tiffin options
- Strong technical implementation and scalability
- Startup-ready execution model

<p align="center">
  <img 
    src="https://drive.google.com/uc?export=view&id=1VX5XdZY486IFZaO0-3S3mb4fZMrtn8ET"
    alt="BiteBox - Ideathon 2025 First Position"
    width="900"
  />
</p>
---

## 🔍 About

Currently serving **100+ real users** actively ordering through BiteBox.

BiteBox ek simple aur fast food-ordering platform hai jo customizable meals, party combos, aur budget-friendly offers provide karta hai.  Co-founder: **Tushar Bhadana** — Co-founder:**Sanjeevan Kumar**.

User flows supported: browse menu ➜ add to cart ➜ checkout ➜ order tracking. Admin panel allows order status updates.

---

## ✨ Key Features

* Customizable meal options
* Party combos / bulk orders
* Real user checkout and order flow
* Order tracking with status update (e.g., "On the Way", "Delivered in 10 min")
* Google Authentication (signup if new, login if existing)
* Responsive UI (desktop + mobile)
* BiteBox coins/discounts integration

---

## 🧰 Tech Stack

* Frontend: React (Vite)
* Backend: Node.js / Express (or Django as used in earlier builds) — REST APIs
* Database: MongoDB (or configured DB)
* Auth: Google OAuth + Email/Password
* Deployment: (Add your hosting: Vercel / Netlify / Heroku / DigitalOcean)

---

## ⚙️ Setup / Local Development

> Project assumes Node.js and npm/yarn installed.

1. Clone the repo

```bash
git clone https://github.com/geekgurjar/BiteBox.git
cd bitebox
```

2. Install frontend dependencies

```bash
cd client
npm install
```

3. Install backend dependencies (if separate)

```bash
cd ../server
npm install
```

4. Create `.env` files (frontend & backend) — example values below.

```env
# backend .env

MONGO_URI=<your_mongo_uri>
JWT_SECRET=<your_jwt_secret>
GOOGLE_CLIENT_ID=<google_client_id>
GOOGLE_CLIENT_SECRET=<google_client_secret>
API_BASE=https://api.bitebox.site
```

5. Run locally

```bash
# from client
npm run dev

# from server
npm run dev
```

Open `http://localhost:5173` (or the port Vite uses) to view the app.

---

## 🧾 API (examples)

* `GET /api/products` — list menu items
* `GET /api/products/:id` — product details
* `POST /api/auth/register` — register user
* `POST /api/auth/login` — login
* `POST /api/payment/orders` — create order
* `GET /api/payment/orders` — fetch orders
* `PUT /api/payment/:id` — update existing order status (important: update `orderTrack` field)

> Note: production API base used earlier: `https://api.bitebox.site` — change as needed.

---

## 👩‍💻 Admin

Admin panel includes features to view orders, edit product details, and update `orderTrack`. Add an `Edit` button to open a modal with: title, description, price, rating, distance, cooktime, category, qty, openTime, closeTime, imgSrc.

---

## 🧪 Testing

* Unit / Integration tests (if any) — add jest / react-testing-library
* Manual: place an order, check order created on backend, and update status using admin UI.

---

## 🤝 Contribution

Contributions welcome! Steps:

1. Fork repository
2. Create feature branch `git checkout -b feat/your-feature`
3. Commit changes `git commit -m "feat: description"`
4. Push and open PR

Please keep code style consistent and add relevant tests.

---

## 📸 Screenshots
<img width="2880" height="1630" alt="image" src="https://github.com/user-attachments/assets/34b8f8f3-36b9-4312-9a49-d047589436ac" />
<img width="2880" height="1630" alt="image" src="https://github.com/user-attachments/assets/d576c166-2433-49e5-b3be-fe3a0302cfa2" />
<img width="2880" height="1630" alt="image" src="https://github.com/user-attachments/assets/255e7f22-f2a6-4475-a835-520dd6bb00e3" />




---


## 📬 Contact

Developer:  tushargujjar35@gmail.com 

---

### Notes (for maintainers)

* Use AppContext for auth state as preferred.
* Keep `components/user/api.js` file if you rely on that structure.
* Shortcut phrase `ky re` should map to quick response text in the demo (if you want to include easter-egg).

---


