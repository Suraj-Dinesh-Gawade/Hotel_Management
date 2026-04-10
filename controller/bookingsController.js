import db from "../db.js";
//Room Ids with Prices   
const roomPrice = {
        1001: 1000,
        1002: 1500,
        1003: 2000,
        1004: 3000,
        1005: 4000,
        2001: 2000,
        2002: 2500,
        2003: 3000,
        2004: 5000,
        2005: 7000,
        3001: 3000,
        3002: 4000,
        3003: 5000,
        3004: 7000,
        3005: 9000,
        4001: 4000,
        4002: 5000,
        4003: 7000,
        4004: 9000,
        4005: 11000,
    }
//preview price
export const previewPrice = (req, res) => {
    const { roomIds, checkIn, checkOut } = req.body;
    if (!roomIds || !checkIn || !checkOut) {
       return res.send("0");
    }
    const inDate = new Date(checkIn);
    const outDate = new Date(checkOut);
    const days = (outDate - inDate) / (1000 * 60 * 60 * 24);
    if (days <= 0) {
        return res.send("Invalid Dates");
    }
   const newCheckIn = new Date(checkIn);
const newCheckOut = new Date(checkOut);

db.query("SELECT * FROM bookings", (err, results) => {
  if (err) return res.send("0");

  for (let b of results) {
let rooms = b.roomIds;

if (typeof rooms === "string") {
  rooms = JSON.parse(rooms);
}

if (!Array.isArray(rooms)) {
  rooms = [];
}
    const oldCheckIn = new Date(b.checkIn);
    const oldCheckOut = new Date(b.checkOut);

    const overlap =
      newCheckIn < oldCheckOut &&
      newCheckOut > oldCheckIn;

    if (overlap) {
      for (let id of roomIds) {
        if (rooms.includes(id)) {
            return res.json({ error: "Room already booked for selected dates" });
        }
      }
    }
  }

  // keep price calculation below
    let dailyTotal = 0;
    for (let id of roomIds) {
        dailyTotal += roomPrice[id] || 0;
    }
    const total = dailyTotal * days;
    res.json({ total });
});
};

//save bookings
export const saveBooking = (req, res) => {
    const { name, age, mobile, email, checkIn, checkOut, members, roomIds } = req.body;
    if (!name || !mobile || !checkIn || !checkOut || !roomIds || roomIds.length === 0) {
    return res.status(400).send("Missing required fields");
}
    let inDate = new Date(checkIn);
    let outDate = new Date(checkOut);
    if (inDate > outDate) {
       return res.status(400).send("Invalid Dates");
    };
    const days = (outDate - inDate) / (1000 * 60 * 60 * 24);
    if (days <= 0) {
        return res.send("Invalid Dates");
    };
    let dailyTotal = 0;
    for (let id of roomIds) {
        dailyTotal += roomPrice[id] || 0;
    }
    const total = dailyTotal * days;
    const booking = req.body;
    booking.totalPrice = total;

    //sql connection
    const sql = `INSERT INTO bookings(name,age,mobile,email,checkIn,checkOut,members,roomIds,totalPrice)
                VALUES(?,?,?,?,?,?,?,?,?)`;
    
const newCheckIn = new Date(checkIn);
const newCheckOut = new Date(checkOut);

db.query("SELECT * FROM bookings", (err, results) => {
  if (err) return res.status(500).send("DB error");

  for (let b of results) {
    let rooms = b.roomIds;

if (typeof rooms === "string") {
  rooms = JSON.parse(rooms);
}

if (!Array.isArray(rooms)) {
  rooms = [];
}
    const oldCheckIn = new Date(b.checkIn);
    const oldCheckOut = new Date(b.checkOut);

    const overlap =
      newCheckIn < oldCheckOut &&
      newCheckOut > oldCheckIn;

    if (overlap) {
      for (let id of roomIds) {
        if (rooms.includes(id)) {
            return res.status(400).send("Room already booked for selected dates");
        }
      }
    }
  }

  // keep your INSERT query here
    db.query(sql, [
        booking.name,
        booking.age,
        booking.mobile,
        booking.email,
        booking.checkIn,
        booking.checkOut,
        JSON.stringify(booking.members),
        JSON.stringify(booking.roomIds),
        booking.totalPrice
    ], (err, result) => {
        if (err) {
            return res.status(500).json({ Error: "Error occured in database", err });
        }
        res.status(200).json({ message: "Booking Saved Succefully" });
    });
    });
}

//get bookings
export const getBookings = (req, res) => {
    const sql = "SELECT * FROM bookings";
    db.query(sql, (err, rows) => {
        if (err) {
            return res.status(500).json({ Error: "Database error" });
        };
        res.json(rows);
    });
};

//delete booking
export const deleteBooking = (req, res) => {
    const id = req.params.id;
    const sql = "DELETE FROM bookings WHERE id = ?";
    db.query(sql,[id], (err) => {
        if (err) {
            return res.status(500).json({ Error: "Database Error in Deletion" });
        }
        res.json({ message: "Deleted Succesfully" });
    });
};