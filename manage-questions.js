import { db } from "./firebase-config.js";

import {
    collection,
    addDoc,
    serverTimestamp
} 
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";


const form = document.getElementById("questionForm");


form.addEventListener("submit", async (e)=>{

    e.preventDefault();


    let questionData = {

        subject: document.getElementById("subject").value,

        question: document.getElementById("question").value,

        optionA: document.getElementById("optionA").value,

        optionB: document.getElementById("optionB").value,

        optionC: document.getElementById("optionC").value,

        optionD: document.getElementById("optionD").value,

        answer: document.getElementById("correctAnswer").value,

        createdAt: serverTimestamp()

    };


    try{


        await addDoc(
            collection(db,"questions"),
            questionData
        );


        alert("Question Added Successfully ✅");


        form.reset();


    }


    catch(error){


        console.log(error);

        alert("Error adding question");


    }


});