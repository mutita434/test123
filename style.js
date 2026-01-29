
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-app.js";
  import { getDatabse, ref, set, get, child } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-database.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyCEv_FqvtTS9YzEX-DJ4YxHY3Sc1Y9YoYE",
    authDomain: "myweb-fcca0.firebaseapp.com",
    projectId: "myweb-fcca0",
    storageBucket: "myweb-fcca0.firebasestorage.app",
    messagingSenderId: "712465224980",
    appId: "1:712465224980:web:00bcbd44be9820ed771e01"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);

  const db = getDatabse(app);
  document.getElementById("app")