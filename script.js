const signupForm = document.getElementById("signupForm");

if (signupForm) {
    signupForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const phone = iti.getNumber(); // phone with country code
        const username = document.getElementById("username").value;
        const password = document.getElementById("password").value;

        firebase.auth()
            .createUserWithEmailAndPassword(email, password)
            .then((userCredential) => {

                // 🔥 SEND WELCOME EMAIL
                emailjs.send("service_echaevd", "template_z65u5om", {
                    name: name,
                    email: email
                })
                .then(() => {
                    console.log("Email sent successfully");
                })
                .catch((error) => {
                    console.log("Email error:", error);
                });

                // Save user locally
                localStorage.setItem("user", JSON.stringify({
                    name: name,
                    email: email,
                    phone: phone,
                    username: username
                }));

                document.getElementById("message").innerText =
                    "Signup successful! Welcome email sent 🎉";

                setTimeout(() => {
                    window.location.href = "login.html";
                }, 1500);
            })
            .catch((error) => {
                document.getElementById("message").innerText = error.message;
            });
    });
}



function googleLogin() {
    const provider = new firebase.auth.GoogleAuthProvider();

    firebase.auth()
        .signInWithPopup(provider)
        .then((result) => {
            const user = result.user;

            // Save user locally
            localStorage.setItem("user", JSON.stringify({
                name: user.displayName,
                email: user.email,
                photo: user.photoURL
            }));

            alert("Welcome " + user.displayName);

            window.location.href = "index.html";
        })
        .catch((error) => {
            console.error("Google Login Error:", error.message);
            alert(error.message);
        });
}



const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const email = document.getElementById("loginEmail").value;
        const password = document.getElementById("loginPassword").value;

        firebase.auth()
            .signInWithEmailAndPassword(email, password)
            .then((userCredential) => {
                console.log("Login success");

                // 🔥 FORCE REDIRECT
                window.location.replace("index.html");
            })
            .catch((error) => {
                console.log(error);
                document.getElementById("message").innerText = error.message;
            });
    });
}


function goSignup() {
    window.location.href = "signup.html";
}

function goLogin() {
    window.location.href = "login.html";
}


function forgotPassword() {
    const email = document.getElementById("loginEmail").value;

    if (!email) {
        document.getElementById("message").innerText = "Please enter your email first!";
        return;
    }

    firebase.auth().sendPasswordResetEmail(email)
        .then(() => {
           
            document.getElementById("message").innerText = "Reset email sent! 📩";
        })
        .catch((error) => {
            document.getElementById("message").innerText = error.message;
        });
}



if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light-mode");
    document.querySelector(".theme-toggle").textContent = "☀️";
}

// Toggle function
function toggleTheme() {
    const body = document.body;
    const btn = document.querySelector(".theme-toggle");

    // rotate animation
    btn.classList.add("rotate");

    setTimeout(() => {
        btn.classList.remove("rotate");
    }, 400);

    body.classList.toggle("light-mode");

    if (body.classList.contains("light-mode")) {
        btn.textContent = "☀️";
        localStorage.setItem("theme", "light");
    } else {
        btn.textContent = "🌙";
        localStorage.setItem("theme", "dark");
    }
}