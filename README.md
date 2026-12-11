# 📚🎬 Watch & Read List

Modern web geliştirme pratikleri kullanılarak **React**, **Tailwind CSS** ve **LocalStorage** ile geliştirilmiş kişisel Kitap ve Film takip uygulaması.

## 📸 Ekran Görüntüsü

![Watch & Read List Uygulama Görünümü](./Screenshot/image.png)

## ✨ Özellikler

- **Ekleme (Create):** Başlık, tür (Kitap / Film), yazar veya yönetmen, okuma/izleme durumu ve 1–5 arası puan bilgisiyle yeni kayıt oluşturma.
- **Listeleme ve Filtreleme (Read & Filter):** Kayıtları kart yapısında görüntüleme ve **All**, **Book**, **Movie** sekmeleriyle türe göre filtreleme.
- **Güncelleme (Update):** Mevcut bir kaydın bilgilerini, durumunu veya puanını düzenleme.
- **Silme (Delete):** İstenmeyen kayıtları listeden tek tıkla kaldırma.
- **Kalıcı Veri Saklama (LocalStorage):** Tarayıcı yenilense dahi tüm verilerin tarayıcı hafızasında korunması.

## 🛠️ Kullanılan Teknolojiler

- **React** (Vite)
- **Tailwind CSS**
- **JavaScript (ES6+)**
- **LocalStorage API**

## 📁 Proje Klasör Yapısı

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