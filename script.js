let tableshowbtn = document.getElementById("memberclick");
let table = document.getElementById("members");
let memberadd = document.getElementById("addcustomer");
let room = document.getElementById("rooms");
let rooms1 = document.getElementById("singleperson");
let rooms2 = document.getElementById("couple");
let rooms3 = document.getElementById("threeperson");
let rooms4 = document.getElementById("fourperson");
let hotelimage = document.getElementById("hotelimage");

function createInputs() {
  const n = document.getElementById("moremembers").value;
  const container = document.getElementById("inputs");
  container.innerHTML = "";
  for (let i = 0; i < n; i++) {
    const name = document.createElement("input");
    name.type = "text";
    name.placeholder = "Name";
    name.className = "extramembername";

    const age = document.createElement("input");
    age.type = "number";
    age.placeholder = "Age";
    age.className = "extramemberage";

    container.appendChild(name);
    container.appendChild(age);
    container.appendChild(document.createElement("br"));
  }
}

let addmemdiv = document.getElementById("addcustomer");
let tabclick1 = document.getElementById("addmembervisible");
tabclick1.onclick = () => {
  addmemdiv.style.display = "block";
  tabclick1.style.textDecoration = "underline";
  roomsheading.style.textDecoration = "none";
  tableshowbtn.style.textDecoration = "none";

  table.style.display = "none";
  room.style.display = "none";
  rooms1.style.display = "none";
  rooms2.style.display = "none";
  rooms3.style.display = "none";
  rooms4.style.display = "none";
  hotelimage.style.display = "none";
};
tabclick1.ondblclick = () => {
  addmemdiv.style.display = "none";
  tabclick1.style.textDecoration = "none";

  hotelimage.style.display = "block";
};

let roomsdiv = document.getElementById("rooms");
let roomsheading = document.getElementById("roomsname");
roomsheading.onclick = () => {
  roomsdiv.style.display = "block";
  roomsheading.style.textDecoration = "underline";
  tabclick1.style.textDecoration = "none";
  tableshowbtn.style.textDecoration = "none";

  memberadd.style.display = "none";
  table.style.display = "none";
  hotelimage.style.display = "none";
};
roomsheading.ondblclick = () => {
  roomsdiv.style.display = "none";
  roomsheading.style.textDecoration = "none";

  hotelimage.style.display = "block";
};

//Rooms selection

function getValue() {
  let roomsselect = document.getElementById("membersselect").value;
  let singleroom = document.getElementById("singleperson");
  let coupleroom = document.getElementById("couple");
  let threepersonsrooms = document.getElementById("threeperson");
  let fourpersonrooms = document.getElementById("fourperson");
  if (roomsselect === "Single") {
    singleroom.style.display = "flex";
    coupleroom.style.display = "none";
    threepersonsrooms.style.display = "none";
    fourpersonrooms.style.display = "none";
  } else if (roomsselect === "Couple") {
    coupleroom.style.display = "flex";
    singleroom.style.display = "none";
    threepersonsrooms.style.display = "none";
    fourpersonrooms.style.display = "none";
  } else if (roomsselect === "Small Family(3) / 3 Members") {
    threepersonsrooms.style.display = "flex";
    coupleroom.style.display = "none";
    singleroom.style.display = "none";
    fourpersonrooms.style.display = "none";
  } else if (roomsselect === "Family(4) / 4 Members") {
    fourpersonrooms.style.display = "flex";
    threepersonsrooms.style.display = "none";
    coupleroom.style.display = "none";
    singleroom.style.display = "none";
  } else {
    fourpersonrooms.style.display = "none";
    threepersonsrooms.style.display = "none";
    coupleroom.style.display = "none";
    singleroom.style.display = "none";
  }
}

//Selecting rooms with ids
function roomids() {
  let no_of_rooms = document.getElementById("noofrooms").value;
  let inputfieldroomid = document.getElementById("roomid");
  inputfieldroomid.innerHTML = "";
  for (let i = 1; i <= no_of_rooms; i++) {
    const room = document.createElement("input");
    room.type = "number";
    room.placeholder = `Room ID ${i}`;
    room.id = `Room_${i}`;
    room.className = "Room";

    inputfieldroomid.appendChild(room);
    inputfieldroomid.appendChild(document.createElement("br"));
  }
}

//Showing total price
function calculateTotal() {
  let checkIn = document.getElementById("checkin").value;
  let checkOut = document.getElementById("checkout").value;

  if (!checkIn || !checkOut) {
    alert("Please select dates");
    return;
  }

  if (new Date(checkOut) <= new Date(checkIn)) {
    alert("Check-out must be after check-in");
    return;
  }

  let n = Number(document.getElementById("noofrooms").value);
  if (n <= 0) {
    alert("Enter number of rooms");
    return;
  }

  // ✅ COLLECT ROOM IDS
  let roomIds = [];
  for (let i = 1; i <= n; i++) {
    let val = document.getElementById(`Room_${i}`)?.value;
    if (val) roomIds.push(Number(val));
  }

  if (roomIds.length === 0) {
    alert("Enter room IDs");
    return;
  }

  // ✅ CALL BACKEND
  previewPrice(roomIds);
}

function previewPrice(roomIds) {
  let total = document.getElementById("totalprice");

  let data = {
    roomIds: roomIds,
    checkIn: document.getElementById("checkin").value,
    checkOut: document.getElementById("checkout").value,
  };

  fetch("http://localhost:8080/booking/previewPrice", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })
    .then(res => res.json())
.then(data => {
  if (data.error) {
    alert(data.error);
    return;
  }
  total.value = data.total;
});
}

//Member saving
function saveBooking() {
  let members = [];
  let inputs = document.querySelectorAll("#inputs input");

  for (let i = 0; i < inputs.length; i += 2) {
    let name = inputs[i].value.trim();
    let age = inputs[i + 1].value;

    // ❗ Skip empty member
    if (name === "" || age === "") continue;

    members.push({
      name: name,
      age: Number(age),
    });
  }
  // ✅ Collect room IDs
  let roomIds = [];
  let n = document.getElementById("noofrooms").value;

  for (let i = 1; i <= n; i++) {
    let val = document.getElementById(`Room_${i}`).value;
    if (val) roomIds.push(Number(val));
  }

  let data = {
    name: document.getElementById("name").value,
    age: Number(document.getElementById("age").value),
    mobile: document.getElementById("mobile").value,
    email: document.getElementById("email").value,
    checkIn: document.getElementById("checkin").value,
    checkOut: document.getElementById("checkout").value,
    members: members,
    roomIds: roomIds, // ✅ VERY IMPORTANT
    totalPrice: Number(document.getElementById("totalprice").value),
  };

fetch("http://localhost:8080/booking/bookings")
  .then(res => res.json())
  .then(bookings => {

    const bookedRooms = new Set();

    bookings.forEach(b => {
let rooms = b.roomIds;

if (typeof rooms === "string") {
  rooms = JSON.parse(rooms);
}

if (!Array.isArray(rooms)) {
  rooms = [];
      }
      rooms.forEach(id => bookedRooms.add(id));
    });

    // check selected rooms
let newCheckIn = new Date(data.checkIn);
let newCheckOut = new Date(data.checkOut);

let alreadyBooked = false;

bookings.forEach(b => {
const rooms = typeof b.roomIds === "string" ? JSON.parse(b.roomIds) : b.roomIds || [];
  let oldCheckIn = new Date(b.checkIn);
  let oldCheckOut = new Date(b.checkOut);

  let overlap =
    newCheckIn < oldCheckOut &&
    newCheckOut > oldCheckIn;

  if (overlap) {
    for (let id of roomIds) {
      if (rooms.includes(id)) {
        alert("Room " + id + " already booked for selected dates");
        alreadyBooked = true;
        return;
      }
    }
  }
});

if (alreadyBooked) return;

    // SAVE ONLY IF FREE
    fetch("http://localhost:8080/booking/saveBooking", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
      .then((res) => res.json())
    .then((msg) => {
  alert("Saved Successfully");

  document.getElementById("inputs").innerHTML = "";
  document.getElementById("moremembers").value = 0;
  document.getElementById("roomid").innerHTML = "";
  document.getElementById("totalprice").value = "";

  loadBookings();
  markBookedRooms();
});

  });
}

function loadBookings() {
  fetch("http://localhost:8080/booking/bookings")
    .then((res) => res.json())
    .then((data) => {
      const table = document.getElementById("bookingTableBody");
      table.innerHTML = "";

      data.forEach((b, index) => {
b.roomIds = typeof b.roomIds === "string" ? JSON.parse(b.roomIds) : b.roomIds || [];
b.members = typeof b.members === "string" ? JSON.parse(b.members) : b.members || []; // Header + remove button
        table.innerHTML += `
          <tr style="background:#e3f2fd;">
            <td colspan="4" id="bdetails"><strong>Booking ${index + 1}</strong></td>
            <td>
              <button onclick="removeBooking(${b.id})">Remove</button>
            </td>
          </tr>
        `;

        // Main person
        table.innerHTML += `
          <tr  class="main-guest-row">
            <td colspan="5" id="tabledatahead">
              <strong>Guest Name:</strong>
              ${b.name} (Age: ${b.age})<br><br>
              <strong>Mobile:</strong> ${b.mobile} | 
              <strong>Email:</strong> ${b.email}<br><br>
              <strong>Total Price:</strong> ₹${b.totalPrice}
              <strong>Stay:</strong>
${b.checkIn} → ${b.checkOut}
<br>

            </td>
          </tr>
        `;

        // Rooms row
        table.innerHTML += `
          <tr style="background:#f1f8e9;">
            <td colspan="5">
              <strong>Rooms:</strong> ${b.roomIds ? b.roomIds.join(", ") : "—"}
            </td>
          </tr>
        `;

        // Extra members
        table.innerHTML += `
          <tr style="background:#f9f9f9;">
            <td colspan="5"><strong>Members With Guest</strong></td>
          </tr>
        `;

        if (b.members && b.members.length > 0) {
          b.members.forEach((m) => {
            table.innerHTML += `
              <tr>
                <td colspan="5">• ${m.name} (Age: ${m.age})</td>
              </tr>
            `;
          });
        } else {
          table.innerHTML += `
            <tr><td colspan="5">No extra members</td></tr>
          `;
        }

        table.innerHTML += `<tr><td colspan="5"><hr></td></tr>`;
      });
    });
}

function markBookedRooms() {
  let checkIn = document.getElementById("checkin").value;
  let checkOut = document.getElementById("checkout").value;

  if (!checkIn || !checkOut) {
  fetch("http://localhost:8080/booking/bookings")
    .then(res => res.json())
    .then(bookings => {

      document.querySelectorAll(".room").forEach(roomDiv => {
        roomDiv.classList.remove("booked-room");
      });

      bookings.forEach(b => {
        let rooms = b.roomIds;

        if (typeof rooms === "string") {
          rooms = JSON.parse(rooms);
        }

        if (!Array.isArray(rooms)) {
          rooms = [];
        }

        rooms.forEach(id => {
          const roomDiv = document.querySelector(
            `.room[data-room-id="${String(id)}"]`
          );
          if (roomDiv) {
            roomDiv.classList.add("booked-room");
          }
        });

      });

    });

  return;
}
  let newCheckIn = new Date(checkIn);
  let newCheckOut = new Date(checkOut);

  fetch("http://localhost:8080/booking/bookings")
    .then((res) => res.json())
    .then((bookings) => {

      document.querySelectorAll(".room").forEach(roomDiv => {
        roomDiv.classList.remove("booked-room");
      });

      bookings.forEach((b) => {
const rooms = typeof b.roomIds === "string" ? JSON.parse(b.roomIds) : b.roomIds || [];
        let oldCheckIn = new Date(b.checkIn);
        let oldCheckOut = new Date(b.checkOut);

        let overlap =
          newCheckIn < oldCheckOut &&
          newCheckOut > oldCheckIn;

        if (overlap) {
         rooms.forEach(id => {
  const roomDiv = document.querySelector(
    `.room[data-room-id="${String(id)}"]`
  );
            if (roomDiv) {
              roomDiv.classList.add("booked-room");
            }
          });
        }
      });
    });
}
window.onload = () => {
  loadBookings();
  markBookedRooms();
  hotelimage.style.display = "block";
};
function removeBooking(id) {
  if (!confirm("Remove this booking?")) return;

  fetch(`http://localhost:8080/booking/${id}`, {
    method: "DELETE",
  }).then(() => {
    loadBookings();
    markBookedRooms();
  });
}

tableshowbtn.onclick = () => {
  table.style.display = "block";
  tableshowbtn.style.textDecoration = "underline";
  roomsheading.style.textDecoration = "none";
  tabclick1.style.textDecoration = "none";

  memberadd.style.display = "none";
  room.style.display = "none";
  rooms1.style.display = "none";
  rooms2.style.display = "none";
  rooms3.style.display = "none";
  rooms4.style.display = "none";
  hotelimage.style.display = "none";
};
tableshowbtn.ondblclick = () => {
  table.style.display = "none";
  tableshowbtn.style.textDecoration = "none";
  memberadd.style.display = "block";
  hotelimage.style.display = "block";
};

document.getElementById("checkin").addEventListener("change", markBookedRooms);
document.getElementById("checkout").addEventListener("change", markBookedRooms);