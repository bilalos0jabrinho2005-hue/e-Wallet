let Loginbtn = document.getElementById("Loginbtn");
let Signinbtn = document.getElementById("Signinbtn");

if(Loginbtn){
    Loginbtn.addEventListener("click",()=>{
        setTimeout(()=>document.location = "/src/view/login.html",2000);
    });
}