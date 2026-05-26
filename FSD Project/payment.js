/* LOAD BOOKING DETAILS */

window.onload=function(){

let name=localStorage.getItem("passengerName");

let seats=localStorage.getItem("selectedSeats");

let price=localStorage.getItem("totalPrice");

document.getElementById("passengerName").innerText=name;

document.getElementById("seatNumbers").innerText=seats;

document.getElementById("totalPrice").innerText=price;

};



/* PAYMENT METHOD SWITCH */

function showMethod(method){

document.querySelectorAll(".payment-box").forEach(box=>{
box.classList.add("hidden");
});

document.getElementById(method).classList.remove("hidden");

}



/* PAYMENT SUCCESS */

function paySuccess(){

document.getElementById("successBox").style.display="block";

}



/* SHOW BOARDING PASS */

function showTicket(){

document.getElementById("successBox").style.display="none";

document.getElementById("ticketBox").style.display="block";

let name=localStorage.getItem("passengerName");

let seats=localStorage.getItem("selectedSeats");

document.getElementById("ticketName").innerText=name;

document.getElementById("ticketSeat").innerText=seats;

}



/* DOWNLOAD TICKET */

function downloadTicket(){

let name=localStorage.getItem("passengerName");

let seats=localStorage.getItem("selectedSeats");

let price=localStorage.getItem("totalPrice");

let ticket=

`SkyReserve Flight Ticket

Passenger: ${name}

Seats: ${seats}

Total Paid: ₹${price}

Flight: SR202
Gate: A12
Boarding: 08:30 AM

Status: Confirmed

Thank you for choosing SkyReserve ✈️
`;

let blob=new Blob([ticket],{type:"text/plain"});

let link=document.createElement("a");

link.href=URL.createObjectURL(blob);

link.download="SkyReserve_Ticket.txt";

link.click();

}