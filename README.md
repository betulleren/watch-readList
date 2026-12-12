# 📚🎬 Watch & Read List

A personal Book and Movie tracking web application built with **React**, **Tailwind CSS**, and **LocalStorage** following modern web development practices.

🔗 **Live Demo:** [https://watch-readlist.netlify.app/](https://watch-readlist.netlify.app/)

## 📸 Screenshot

![Watch & Read List Preview](./Screenshot/image.png)

## ✨ Features

- **Create:** Add new books or movies with title, type (Book / Movie), creator (Author / Director), status, and a 1–5 star rating.
- **Read & Filter:** View all entries in a responsive card layout and filter items by category using **All**, **Book**, and **Movie** tabs.
- **Update:** Edit existing items to update their details, reading/watching status, or rating.
- **Delete:** Remove unwanted entries from the list with a single click.
- **Persistent Storage (LocalStorage):** Automatically saves all records in the browser so data persists across page reloads.

## 🛠️ Tech Stack

- **React** (Vite)
- **Tailwind CSS**
- **JavaScript (ES6+)**
- **LocalStorage API**

## 📁 Project Structure

```text
watch-readlist/
├── Screenshot/
│   └── image.png
├── src/
│   ├── Components/
│   │   ├── MediaCard.jsx
│   │   └── MediaForm.jsx
│   ├── Interfaces/
│   │   ├── mediaModel.js
│   │   └── storageHelper.js
│   ├── Pages/
│   │   └── HomePage.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md