async function login() {
const user = document.getElementById("user").value;
const pass = document.getElementById("pass").value;


const r = await fetch("/api/login", {
method: "POST",
headers: { "Content-Type": "application/json" },
body: JSON.stringify({ user, pass })
});


const data = await r.json();
localStorage.token = data.token;


location.href = data.admin ? "admin.html" : "chat.html";
}