console.log("Auth JS loaded ✅");

/* ===== LOGIN ===== */
function login() {
    console.log("Login clicked");

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    fetch("http://localhost:4000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
    })
    .then(res => {
        if (!res.ok) throw new Error(`Server error: ${res.status}`);
        return res.json(); // parse JSON only if response is OK
    })
    .then(data => {
        alert(data.message);
        if (data.success) window.location.href = "/frontend/index.html";
    })
    .catch(err => {
        console.error("FETCH ERROR:", err);
        alert("Error connecting to server or invalid response");
    });
}

/* ===== SIGNUP ===== */
function signup() {
    console.log("Signup clicked");

    const name = document.getElementById("signupName").value;
    const email = document.getElementById("signupEmail").value;
    const password = document.getElementById("signupPassword").value;

    console.log("Sending request to backend...");

    fetch("http://localhost:4000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password })
    })
    .then(res => {
        if (!res.ok) throw new Error(`Server error: ${res.status}`);
        return res.json(); // parse JSON if OK
    })
    .then(data => {
        alert(data.message);
    })
    .catch(err => {
        console.error("FETCH ERROR:", err);
        alert("Error connecting to server or invalid response");
    });
}