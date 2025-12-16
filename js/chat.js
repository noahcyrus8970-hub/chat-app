const socket = io();


function send() {
const msg = document.getElementById("msg").value;
socket.emit("message", msg);
}


socket.on("message", msg => {
document.getElementById("msgs").innerHTML += `<div>${msg}</div>`;
});