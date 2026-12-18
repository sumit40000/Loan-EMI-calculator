# Loan EMI Calculator

A responsive Loan EMI Calculator built with **React (Vite)** and **Tailwind CSS** as part of the **Credit Samadhan** Front-End Internship assignment.

## Features
- **Real-time EMI Calculation**: Calculates Monthly EMI, Total Interest Payable, and Total Amount Payable instantly.
- **Tenure Toggle**: Seamlessly switch loan tenure between **Years** and **Months**.
- **Edge Case & Input Validation**: Handles `0%` interest loans (no-cost EMI) without `NaN` errors, restricts invalid/negative inputs, and avoids flashing errors while clearing fields.
- **Indian Currency Formatting**: Uses `Intl.NumberFormat("en-IN")` to display amounts in proper ₹ notation.
- **Modular Architecture**: Separates pure business logic (`src/utils/`) from UI components (`src/components/`).

## Tech Stack
- React (Vite)
- Tailwind CSS (v4)
- JavaScript (ES6+)

## Folder Structure
```text
src/
├── components/
│   └── EmiCalculator.jsx   # State, validation wiring, and responsive UI
├── utils/
│   └── emi.js              # EMI calculation, validation, and INR formatting
└── App.jsx                 # Root layout component