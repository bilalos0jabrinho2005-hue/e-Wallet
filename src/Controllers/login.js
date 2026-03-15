import finduserbymail from "/src/model/database.js";
let mail = document.getElementById("mail");
let password = document.getElementById("password");
let submitbtn = document.getElementById("submitbtn");
let userTrouve;
submitbtn.addEventListener("click", () => {
  console.log("Email saisi :", mail.value);
  console.log("Password saisi :", password.value);
   userTrouve = finduserbymail(mail.value, password.value);
  console.log("Utilisateur trouvé :", userTrouve); // null ou objet ?

  if (userTrouve) {
    sessionStorage.setItem("Currentuser", JSON.stringify(userTrouve));
    setTimeout(() => (document.location = "/src/view/dashboard.html"), 2000);
  } else {
    
  }
});
