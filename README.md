# 🔐 Laboratorio 1: Autenticación con Firebase

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge\&logo=html5\&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge\&logo=css3\&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge\&logo=javascript\&logoColor=black)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge\&logo=firebase\&logoColor=black)
![Authentication](https://img.shields.io/badge/Firebase%20Authentication-Enabled-orange?style=for-the-badge)

---

## 📖 Descripción del Proyecto

Este proyecto corresponde al **Laboratorio 1: Autenticación con Firebase**, desarrollado como parte de las actividades prácticas de la asignatura.

La aplicación implementa un sistema básico de autenticación utilizando **Firebase Authentication**, permitiendo:

* Registro de usuarios mediante correo electrónico y contraseña.
* Inicio de sesión.
* Gestión de sesiones.
* Protección de páginas privadas.
* Cierre de sesión.

El objetivo principal es comprender el funcionamiento de una plataforma **Backend as a Service (BaaS)** y la integración de servicios de autenticación en aplicaciones web utilizando HTML, CSS y JavaScript.

---

## 👨‍🎓 Información del Estudiante

| Campo              | Información |
| ------------------ | ----------- |
| Nombre(s)          |Andrés Miguel|
| Apellido(s)        |Pichinte López|
| Correo Electrónico |andresmiguel022@gmail.com|
| Asignatura         |Desarrollo Web 1|
| Docente            |Vladimir Mate|
| Fecha de Entrega   |31 Julio 2026|

---

## 🎯 Objetivos del Laboratorio

* Comprender el concepto de Backend as a Service (BaaS).
* Integrar Firebase en una aplicación web.
* Implementar autenticación mediante correo electrónico y contraseña.
* Gestionar sesiones de usuario.
* Proteger recursos y páginas privadas.

---

## 🛠️ Tecnologías Utilizadas

* HTML5
* CSS3
* JavaScript (ES Modules)
* Firebase Authentication
* Visual Studio Code
* Live Server

---

## 📁 Estructura del Proyecto

```text
firebase-auth-lab/
│
├── index.html
├── registro.html
├── dashboard.html
│
├── css/
│   └── styles.css
│
└── js/
    └── app.js
```

---

## 🚀 Funcionalidades Implementadas

* [x] Registro de usuarios
* [x] Inicio de sesión
* [x] Gestión de sesión
* [x] Protección de páginas privadas
* [x] Cierre de sesión

---

## 🔄 Flujo de la Aplicación

```text
Registro
    ↓
Inicio de Sesión
    ↓
Dashboard
    ↓
Cerrar Sesión
```

---

## 🔥 Configuración de Firebase

El proyecto utiliza Firebase Authentication mediante el proveedor:

```text
Correo electrónico / Contraseña
```

La configuración específica del proyecto se encuentra definida en:

```text
js/app.js
```

---

## 📸 Capturas de Pantalla

### Registro de Usuario

![Registro de un nuevo usuario](screenshots/registro.jpg)

### Inicio de Sesión

![Inicio de sesión](screenshots/login.jpg)

### Dashboard

![Dashboard](screenshots/dashboard.jpg)

---

## 📚 Conceptos Aprendidos

* Firebase
* Firebase Authentication
* Backend as a Service (BaaS)
* Autenticación de usuarios
* Gestión de sesiones
* Protección de rutas
* Integración de APIs

---

## ✍️ Observaciones

Dificultades: Al probar la aplicación con el servidor de VSCode (Live Preview) en un navegador externo, la aplicación funciona cuando se abre "127.0.0.1:3000" pero NO funciona si se abre "localhost:3000" (aunque ambas direcciones deberían significar lo mismo); en este último caso, la página carga pero el script no funciona (como puede verse en la consola).

Excelente actividad, muy ilustrativa para aprender a implementar autenticación.

[Enlace al Proyecto](https://materialknight.github.io/lab-auth-firebase/)

---

## 📄 Licencia

Proyecto desarrollado con fines académicos para prácticas de laboratorio.
