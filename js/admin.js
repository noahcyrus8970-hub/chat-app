async function create() {
await fetch("/api/admin/create", {
method: "POST",
headers: {
"Content-Type": "application/json",
"Authorization": localStorage.token
},
body: JSON.stringify({
user: user.value,
pass: pass.value,
admin: admin.checked
})
});


alert("Criado");
}