// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth} from "firebase/auth";
import {getFirestore} from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAr79toJ3IZsXqu1dH4hy9TwoXVwUJgzjs",
  authDomain: "seacred-novaris.firebaseapp.com",
  projectId: "seacred-novaris",
  storageBucket: "seacred-novaris.firebasestorage.app",
  messagingSenderId: "417608068468",
  appId: "1:417608068468:web:4611ac419266ae90009021"
};



//Initialize Firebase
const app = initializeApp(firebaseConfig);

//Export so other files can use them
export const auth = getAuth(app);
export const db = getFirestore(app);