let basePrice = parseInt(localStorage.getItem("price")) || 0;
const container = document.getElementById("seatContainer");
const count = document.getElementById("count");
const total = document.getElementById("total");
const seatList = document.getElementById("seatList");

let selectedSeats = [];
let totalPrice = 0;

// seat types
const seatTypes = ["window","middle","aisle","aisle","middle","window"];

// create rows
for(let row = 1; row <= 10; row++){

    const rowDiv = document.createElement("div");
    rowDiv.classList.add("row");

    for(let col = 0; col < 6; col++){

        // aisle gap
        if(col === 3){
            const aisle = document.createElement("div");
            aisle.classList.add("aisle-gap");
            rowDiv.appendChild(aisle);
        }

        const seat = document.createElement("div");
        seat.classList.add("seat");

        let type = seatTypes[col];
        seat.classList.add(type);

        // seat number
        let seatNo = row + String.fromCharCode(65 + col);
        seat.dataset.seat = seatNo;
        seat.innerText = seatNo;

        // random booked seats
        if(Math.random() < 0.2){
            seat.classList.add("occupied");
        }

        // click event
        seat.addEventListener("click", function(){

            if(seat.classList.contains("occupied")) return;

            seat.classList.toggle("selected");
            updateSeats();

        });

        rowDiv.appendChild(seat);
    }

    container.appendChild(rowDiv);
}

// update seats
function updateSeats(){

    selectedSeats = [];
    totalPrice = 0;

    const seats = document.querySelectorAll(".seat.selected");
    seatList.innerHTML = "";

    seats.forEach(seat => {

        let seatNo = seat.dataset.seat;
        selectedSeats.push(seatNo);

        let price = 0;

        if(seat.classList.contains("window")) price = 700;
        if(seat.classList.contains("middle")) price = 500;
        if(seat.classList.contains("aisle")) price = 600;

        totalPrice += price;

        const li = document.createElement("li");
        li.innerText = seatNo + " - ₹" + price;
        seatList.appendChild(li);

    });

    count.innerText = selectedSeats.length;
    total.innerText = basePrice+totalPrice;
}
function goToPassenger(){

    if(selectedSeats.length === 0){
        alert("Please select at least one seat.");
        return;
    }

    // store seats in localStorage
    localStorage.setItem("selectedSeats", JSON.stringify(selectedSeats));
    localStorage.setItem("totalPrice", totalPrice);

    // go to passenger page
    window.location.href = "passenger.html";

}