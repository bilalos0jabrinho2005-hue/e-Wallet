import finduserbymail from "/src/model/database.js";
let mail = document.getElementById("mail");
let password = document.getElementById("password");
let submitbtn = document.getElementById("submitbtn");
submitbtn.addEventListener("click", () => {
  if (mail.value === "" || password.value === "") {
    return alert("veuillez remplir tous les champs !! ");
  }
  setTimeout(() => (submitbtn.textContent = "Loading"), 400);
  setTimeout(() => (submitbtn.textContent = "Loading."), 800);
  setTimeout(() => (submitbtn.textContent = "Loading.."), 1200);
  setTimeout(() => (submitbtn.textContent = "Loading..."), 1600);
  if (finduserbymail(mail.value, password.value)) {
    setTimeout(() => (document.location = "/src/view/dashboard.html"), 2000);
  } else {
    setTimeout(() => {
      alert("mot de passe ou email incorrect");
      submitbtn.textContent = "Se Connecter";
    }, 2000);
  }
});
