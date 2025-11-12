
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAafHrygoBzcjkGkNMBYAasSisksrucwZw",
  authDomain: "panaderia-de-karla.firebaseapp.com",
  projectId: "panaderia-de-karla",
  storageBucket: "panaderia-de-karla.firebasestorage.app",
  messagingSenderId: "392280549115",
  appId: "1:392280549115:web:85185a6b7b854a69d3325e"
};

// INICIALIZAR FIREBASE
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();
