# Dream Break — Hotel Management System

A full-stack hotel room booking and guest management web application built with **Node.js, Express, MySQL, and Vanilla JavaScript**. Originally developed as a 2nd-semester Java application and migrated to a REST API-backed web architecture.

## Key Features
* **Guest & Multi-Member Booking:** Register primary guests along with dynamically generated fields for additional accompanying members.
* **Room Catalog (20 Rooms):** Browse rooms across 4 categories—Single (`1001–1005`), Couple (`2001–2005`), Small Family / 3 Members (`3001–3005`), and Family / 4 Members (`4001–4005`).
* **Date-Overlap Prevention:** Automatically checks existing bookings and blocks double-booking for overlapping check-in/check-out dates, visually marking unavailable rooms.
* **Dynamic Price Preview:** Calculates total stay cost via the backend before confirming a reservation.
* **Booking Management:** View all active bookings with guest details, assigned rooms, and extra members, with one-click booking removal.

## Tech Stack
* **Frontend:** HTML5, CSS3, Vanilla JavaScript (`fetch` API)
* **Backend:** Node.js, Express.js, CORS, dotenv
* **Database:** MySQL (`mysql2`)

## API Endpoints
Base URL: `http://localhost:8080/booking`

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/previewPrice` | Calculates total price for selected room IDs and stay dates |
| `POST` | `/saveBooking` | Saves a new guest booking and room assignment to MySQL |
| `GET` | `/bookings` | Fetches all stored bookings |
| `DELETE` | `/:id` | Deletes a booking by ID |

## Screenshots
<!-- Replace with your actual screenshot filenames inside the screenshots/ folder -->
![Home Page](Screenshots/HomePage.png)
![Booking Form](Screenshots/booking.png)
![Rooms](Screenshots/rooms_two.png)
![Rooms Family](Screenshots/room_four.png)
![Data](Screenshots/data.png)


## How to Run Locally

1. **Clone the repository**
   ```bash
   git clone [https://github.com/suraj-gawade-max/your-repo-name.git](https://github.com/suraj-gawade-max/your-repo-name.git)
   cd your-repo-name