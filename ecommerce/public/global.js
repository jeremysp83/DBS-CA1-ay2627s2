//in this file we just put in all the things which have to happen in every single js just for ease of use and whatnot

document.addEventListener("DOMContentLoaded", () => {
    const token = localStorage.getItem("token");
    if (!token) {
        window.location.href = "/auth/login";
        return;
    }
    const username = localStorage.getItem("username") || "User";
  document.getElementById("navUsername").textContent = username;
  //this is just the global function that we use to call the next function in the chain its faster than all this
  callFirst()
});


function showError(msg) {
  const el = document.getElementById("message");
  el.textContent = msg;
  el.className = "message error";
}