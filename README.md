<div align="center">
  <img src="img/logo.png" alt="RentLens Logo" width="120" />
  <h1>RentLens Camera Rental</h1>
  <p><strong>A Modern, Native JavaScript Camera Rental Management System</strong></p>
</div>

<br/>

**RentLens** is a fully functional, front-end web application built explicitly using Vanilla HTML, CSS, and JavaScript. Originally developed for a university project, the system provides a professional, lightweight, and database-free (utilizing `localStorage`) approach to managing a camera rental catalog and tracking transaction history.

It features a beautiful light-mode semantic UI inspired by premium camera rental platforms (e.g. *Imajirent*).

## ✨ Features

- **Dynamic Catalog:** Browse an extensive list of 16 meticulously priced professional camera kits, lenses, drones, and accessories perfectly bound to real-world images.
- **Cart & Multi-Item Transactions:** Add multiple items into a rental cart. Set durations individually for each item or sync them globally across the entire cart. Subtotals and grand totals are calculated dynamically based on native JSON per-item pricing schemas.
- **Persistent Storage:** All transaction history is gracefully stored directly on the user's browser via HTML5 `localStorage`. No database setup necessary!
- **History Tracking & Filtering:** View previously rented items organized thoughtfully per user. Features robust sorting mechanisms (by Dates, Grand Totals) and Search-By-Name filters.
- **CRUD Capable:** Complete Create, Read, Update (edit cart data), and Delete (with custom inline confirmations) functionality without ever making an XHR request or refreshing the browser.
- **Responsive Design:** Polished desktop interface that perfectly fluidly adapts to mobile views, featuring grid stackings and scrollable cart wrappers.
- **Dual-Font Typography:** Uses Google's `Outfit`, `Poppins`, `Playfair Display`, and `Space Grotesk` fonts to achieve an elegant aesthetic.

## 🛠 Tech Stack

- **HTML5:** Semantic architecture.
- **CSS3:** Custom utility classes, CSS Variables for seamless light-theme toggling, CSS Grid/Flexbox layouts. No Bootstrap or CSS frameworks used.
- **Vanilla JavaScript (ES6):** Complete application logic, DOM manipulation, and persistence handling handled natively via a single `script.js` file.

## 🚀 Getting Started

Since RentLens is a pure front-end application, setup is incredibly straightforward and doesn't require any package managers or local web servers to boot.

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/rentlens.git
   ```

2. **Open the project**
   Navigate to the target directory and open `index.html` directly in your favorite modern browser:
   - On Windows: Double-click `index.html`
   - On macOS/Linux: `open index.html` or drag-and-drop the file into a browser.

3. Voilà! The app is ready to use and automatically creates an isolated local storage environment to track your rental tests.

## 📸 Screenshots

*(To be added manually once uploaded to GitHub - you can insert screenshots of the homepage, cart form, and history cards here)*

## 🤝 Contribution

This project was built to demonstrate an understanding of core Web Development principles (DOM Events, Forms, LocalStorage, Grid Layouts). Pull requests, issues, and feature suggestions are welcome and appreciated.

---
*Developed with pristine attention to front-end aesthetics and zero third-party framework dependencies.*
