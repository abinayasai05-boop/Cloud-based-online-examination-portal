import { db } from "./firebase-config.js";

import {
collection,
addDoc
}
from "https://www.gstatic.com/firebasejs/12.17.0/firebase-firestore.js";


const form = document.getElementById("examSettingsForm");


if(form){

form.addEventListener("submit", async(e)=>{

e.preventDefault();


const subject = document.getElementById("subject").value;

const duration = document.getElementById("duration").value;

const totalQuestions = document.getElementById("totalQuestions").value;

const examDate = document.getElementById("examDate").value;

const startTime = document.getElementById("startTime").value;

const endTime = document.getElementById("endTime").value;

const status = document.getElementById("status").value;



try{


await addDoc(collection(db,"examSettings"),{


subject: subject,

duration: Number(duration),

totalQuestions: Number(totalQuestions),

examDate: examDate,

startTime: startTime,

endTime: endTime,

status: status,

createdAt: new Date()


});


alert("Exam Settings Saved Successfully");


form.reset();


}


catch(error){

alert(error.message);

}


});

}