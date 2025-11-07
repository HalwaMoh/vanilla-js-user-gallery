 Vanilla JS User Data Gallery

Project Overview

This is a modern, responsive front-end application built using core web technologies to demonstrate strong foundational skills in asynchronous data handling and DOM manipulation.

The goal of this project is to fetch mock user profile data from a public RESTful API (JSONPlaceholder) and display it in a clean, card-based grid layout.

 Technologies Used

This project was developed without the use of frameworks (like React or Vue) to prove proficiency with core web development fundamentals:

* Vanilla JavaScript (ES6+): Used for all core logic, including API fetching (fetch), error handling, and dynamic generation of HTML elements (DOM manipulation).
* HTML5: Used for the semantic structure of the page.
* Tailwind CSS (via CDN): Used for rapid and responsive styling, ensuring the layout is mobile-first and maintains professional design standards.

 Features Implemented

* Asynchronous Data Fetching: Successfully retrieves data from an external RESTful API.
* Conditional Rendering: Displays a "Loading user data..." message while waiting for the network request to complete.
* Dynamic UI Generation: Maps the JSON response data into styled, component-like user cards.
* Responsive Design: The card grid automatically adjusts for mobile, tablet, and desktop screens using Tailwind's utility classes.

How to Run Locally

You do not need Node.js or any package manager (npm) to run this project.

1.  Clone the Repository:
   
    git clone https://github.com/HalwaMoh
    
2.  Open the File:
    * Navigate into the project folder.
    * Right-click index.html and select "Open with Live Server" (if using the VS Code extension).
    * *Alternatively,* simply double-click index.html to open it in your browser.

> Note: If running locally (via file:// URL) causes the cards not to load, it is likely due to the browser's CORS policy blocking the API request. Using the Live Server extension or deploying the project (e.g., via Netlify) will resolve this.

