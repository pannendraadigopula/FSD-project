function goToFlights(){

let from = document.getElementById("from").value;
let to = document.getElementById("to").value;
let date = document.querySelector(".date input").value;

if(from === "select" || to === "select"){
    alert("Please select departure and destination.");
    return;
}

if(from === to){
    alert("From and To cannot be the same.");
    return;
}

if(date === ""){
    alert("Please select a travel date.");
    return;
}

/* pass data to next page */
window.location.href = 
`flightlist.html?from=${from}&to=${to}&date=${date}`;

}

let counts = { adult: 1, child: 0, infant: 0 };
  let cabinClass = 'Economy';

  document.getElementById('adultMinus').disabled  = true;
  document.getElementById('childMinus').disabled  = true;
  document.getElementById('infantMinus').disabled = true;

  function toggleList() {
    const list = document.getElementById('selectList');
    const btn  = document.getElementById('selectBtn');
    list.classList.toggle('show');
    btn.classList.toggle('open');
  }

  function change(type, delta) {
    counts[type] = Math.max(0, counts[type] + delta);
    if (type === 'adult' && counts.adult < 1) counts.adult = 1;
    document.getElementById(type + 'Val').textContent = counts[type];
    document.getElementById('adultMinus').disabled  = counts.adult  <= 1;
    document.getElementById('childMinus').disabled  = counts.child  <= 0;
    document.getElementById('infantMinus').disabled = counts.infant <= 0;
  }

  function selectClass(cls) {
    cabinClass = cls;
    ['Economy','Premium','Business'].forEach(c =>
      document.getElementById('cls-' + c).classList.remove('selected')
    );
    document.getElementById('cls-' + cls).classList.add('selected');
  }

  function done() {
    const total   = counts.adult + counts.child + counts.infant;
    const paxText = total === 1 ? '1 Passenger' : total + ' Passengers';
    document.getElementById('btnText').textContent = paxText + ' · ' + cabinClass;
    document.getElementById('selectList').classList.remove('show');
    document.getElementById('selectBtn').classList.remove('open');
  }
document.getElementById("dateInput").min = new Date().toISOString().split("T")[0];
  document.addEventListener('click', function(e) {
    const wrap = document.getElementById('selectBtn').parentElement;
    if (!wrap.contains(e.target)) {
      document.getElementById('selectList').classList.remove('show');
      document.getElementById('selectBtn').classList.remove('open');
    }
  });