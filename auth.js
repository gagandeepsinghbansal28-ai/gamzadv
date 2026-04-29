function saveUser(username, password) {
    const user = { username, password };
    localStorage.setItem("user", JSON.stringify(user));
}


function getUser() {
    return JSON.parse(localStorage.getItem("user"));
}


function loginUser(username, password) {
    const user = getUser();

    if (!user) {
        return "No user found, please sign up!";
    }

    if (user.username === username && user.password === password) {
        return "success";
    } else {
        return "Invalid credentials!";
    }
}