function validateLogin() {
    var user = document.getElementById("username").value;
    var pass = document.getElementById("password").value;

    if (user === "harsh" && pass === "12345") {
        alert("Login Successful!");
        return true;
    } else {
        document.getElementById("msg").innerHTML = "Invalid Login!";
        return false;
    }
}
