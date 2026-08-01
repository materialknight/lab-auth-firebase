import { initializeApp } from "https://www.gstatic.com/firebasejs/12.17.0/firebase-app.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

import {
   getAuth,
   createUserWithEmailAndPassword, // Registrar
   signInWithEmailAndPassword, // Iniciar sesion
   onAuthStateChanged, // Dashboard. Contenido Personalizado
   signOut,
} from "https://www.gstatic.com/firebasejs/12.17.0/firebase-auth.js";


const firebaseConfig = {
   apiKey: "AIzaSyAqwTwjRvVsDVa2-dy6rZBarbfJVtlkWhs",
   authDomain: "lab-auth-firebase-3638d.firebaseapp.com",
   projectId: "lab-auth-firebase-3638d",
   storageBucket: "lab-auth-firebase-3638d.firebasestorage.app",
   messagingSenderId: "244308396849",
   appId: "1:244308396849:web:526a51bae4435434823e10"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app)

// Test
console.log("Firebase initialized successfully");
console.log(app)

// Form
const formRegistro = document.getElementById("form-registro")

if (formRegistro)
{
   formRegistro.addEventListener("submit", async (event) => {
      event.preventDefault();

      const email = document.getElementById("email-registro").value;
      const password = document.getElementById("password-registro").value;

      try
      {
         const userCredential = await createUserWithEmailAndPassword(auth, email, password);

         alert("Usuario creado correctamente")

         console.log("Usuario creado:", userCredential.user)

         window.location.href = "index.html"
      } catch (error)
      {
         console.error("Error al registrar usuario:", error.message)
         alert("Error al registrar usuario: " + error.message)
      }
   });
}


// Connection form
const formLogin = document.getElementById("form-login")

if (formLogin)
{
   formLogin.addEventListener("submit", async (event) => {
      event.preventDefault()
      const email = document.getElementById("email-login").value;

      const password = document.getElementById("password-login").value;

      try
      {
         const userCredential =
            await signInWithEmailAndPassword(
               auth,
               email,
               password
            );

         console.log(
            "Usuario autenticado:",
            userCredential.user
         )

         alert("Inicio de sesion exitoso")
         window.location.href = "dashboard.html"

      } catch (error)
      {

         console.error(error)
         alert("Correo electrónico o contraseña incorrectos");
      };
   })
}
// Private
const usuarioInfo = document.getElementById("usuario-info")

if (usuarioInfo)
{
   onAuthStateChanged(auth, (user) => {
      if (user)
      {
         usuarioInfo.textContent =
            "Bienvenido: " + user.email;
      } else
      {
         window.location.href = "index.html"
      }
   })
}


// Logout
const btnLogout = document.getElementById("btn-logout");

if (btnLogout)
{
   btnLogout.addEventListener("click", async () => {
      try
      {
         await signOut(auth);
         alert("Sesion cerrada correctamente")
         window.location.href = "index.html"
      }
      catch (error)
      {
         console.error(error)
         alert("Error al cerrar sesion")
      }
   })
}


















