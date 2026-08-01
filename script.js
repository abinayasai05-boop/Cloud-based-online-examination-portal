import { auth } from "./firebase-config.js";
import { signInWithEmailAndPassword } 
from "https://www.gstatic.com/firebasejs/12.17.0/firebase-auth.js";


/* Student Login */

const studentForm = document.getElementById("loginForm");

if (studentForm) {

studentForm.addEventListener("submit", async (e)=>{

e.preventDefault();

const email = document.getElementById("email").value;
const password = document.getElementById("password").value;


try {

await signInWithEmailAndPassword(auth,email,password);

alert("Student Login Successful");

window.location.assign("student-dashboard.html");

}

catch(error){

alert(error.message);

}

});

}


/* Admin Login */
const adminForm = document.getElementById("adminLoginForm");

if(adminForm){

adminForm.addEventListener("submit", async(e)=>{

e.preventDefault();

const email=document.getElementById("adminEmail").value;
const password=document.getElementById("adminPassword").value;

try{

await signInWithEmailAndPassword(auth,email,password);

alert("Admin Login Successful");

window.location.assign("admin-dashboard.html");

}

catch(error){

alert(error.message);

}

});

}
