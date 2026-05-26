document.getElementById("passengerForm").addEventListener("submit", function(e){

    e.preventDefault();

    // GET PASSENGER NAME
    let passengerName = document.getElementById("name").value;

    // SAVE PASSENGER NAME
    localStorage.setItem("passengerName", passengerName);

    // GO TO PAYMENT PAGE
    window.location.href = "payment.html";

});