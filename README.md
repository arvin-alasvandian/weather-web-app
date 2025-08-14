# 🌦️ Weather Web App

A modern, responsive weather application built with **React** (Vite) and styled using **Tailwind CSS** and **Bootstrap**.  
It fetches real-time weather data for UK cities using the **OpenWeatherMap API**.

---

## ✨ Features

- **Search by City** – Instantly fetch current weather conditions.
- **Responsive Design** – Works seamlessly on desktop and mobile devices.
- **Component-Based Architecture** – Modular, maintainable React code.
- **Modern UI Styling** – Tailwind CSS for utility-first styling + Bootstrap elements.
- **Weather Card Display** – Shows temperature, conditions, and related weather details.
- **Clear Project Structure** – Separate `Client` and `Server` folders.

---

## 📂 Project Structure

```
weather-web-app-final/
│
├── Client/                 # React + Vite frontend
│   ├── public/             
│   ├── src/                 # React components, CSS, assets
│   ├── package.json         
│   └── vite.config.js       
│
├── Server/                 # Backend (Node.js/Express if used)
│   ├── package.json         
│   └── index.js             
│
└── README.md               # This file
```

---

## 🚀 Getting Started

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/weather-web-app.git
cd weather-web-app
```

### 2️⃣ Install Dependencies

#### Client
```bash
cd Client
npm install
```

#### Server (if used)
```bash
cd ../Server
npm install
```

---

## 🔑 API Key Setup

This app requires an **OpenWeatherMap API key**.  
1. Sign up at [OpenWeatherMap](https://openweathermap.org/api) and get your key.  
2. Create a `.env` file in the `Client` folder:
```
VITE_OPENWEATHER_API_KEY=your_api_key_here
```
⚠ **Do NOT commit `.env` to GitHub**.

---

## ▶ Running the App

### Start the Client
```bash
cd Client
npm run dev
```
The app will run at: **http://localhost:5173** (default Vite port)

### Start the Server (if needed)
```bash
cd Server
npm start
```

---

## 📦 Build for Production
```bash
cd Client
npm run build
```

---

## 🛠 Technologies Used

- [React](https://react.dev/) – Frontend library
- [Vite](https://vitejs.dev/) – Fast build tool
- [Tailwind CSS](https://tailwindcss.com/) – Utility-first CSS framework
- [Bootstrap](https://getbootstrap.com/) – Component-based styling
- [OpenWeatherMap API](https://openweathermap.org/api) – Weather data source

---

## 🤝 Contributing

1. Fork the repository  
2. Create a feature branch (`git checkout -b feature-name`)  
3. Commit changes (`git commit -m "Added new feature"`)  
4. Push to your branch (`git push origin feature-name`)  
5. Create a Pull Request

---

## 📜 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

**Arvin Alasvandian Shekari**  
[GitHub](https://github.com/arvin-alasvandian) | [LinkedIn](https://www.linkedin.com/in/arvin-alasvandian-shekari)

