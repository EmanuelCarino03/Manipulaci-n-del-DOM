// console.log ( document ); = imprime el documento en la consola 

const nameipt = document.getElementById("nameipt");
const emailipt = document.getElementById("emailipt");
const ageipt = document.getElementById("ageipt");

const formBtn = document.getElementById("formBtn");
const clearBtn = document.getElementById("clearBtn");

const greeting = document.getElementById("greeting");

const nameAlert = document.getElementById("nameAlert");
const emailAlert = document.getElementById("emailAlert");
const ageAlert = document.getElementById("ageAlert");

formBtn.addEventListener("click", (evento) => {

    evento.preventDefault();

    let isValid = true;

    const nameRegex = /^[A-Za-zÁÉÍÓÚáéíóúñÑ\s]+$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (nameipt.value.length < 3 || !nameRegex.test(nameipt.value)) {

        nameAlert.style.display = "block";
        isValid = false;

    } else {

        nameAlert.style.display = "none";

    }

    if (!emailRegex.test(emailipt.value)) {

        emailAlert.style.display = "block";
        isValid = false;

    } else {

        emailAlert.style.display = "none";

    }

    if (ageipt.value <= 0 || ageipt.value === "") {

        ageAlert.style.display = "block";
        isValid = false;

    } else {

        ageAlert.style.display = "none";

    }

    if (isValid) {

        greeting.innerText = `Hola ${ nameipt.value }, tus datos fueron enviados correctamente.`;

    } else {

        greeting.innerText = "";

    }

});

clearBtn.addEventListener("click", () => {

    nameipt.value = "";
    emailipt.value = "";
    ageipt.value = "";

    greeting.innerText = "";

    nameAlert.style.display = "none";
    emailAlert.style.display = "none";
    ageAlert.style.display = "none";

});