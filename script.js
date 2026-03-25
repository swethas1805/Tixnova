const seatContainer = document.getElementById("seats");
const totalDisplay = document.getElementById("total");
let total = 0;

for(let i=0;i<36;i++){
let seat = document.createElement("div");
seat.classList.add("seat");

seat.addEventListener("click",()=>{
seat.classList.toggle("selected");
if(seat.classList.contains("selected")) total+=150;
else total-=150;
totalDisplay.innerText = total;
});

seatContainer.appendChild(seat);
}

function goPayment(){
window.location.href = "payment.html";
}

