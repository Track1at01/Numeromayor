const numero1in = document.getElementById("numero1in")
const numero2in = document.getElementById("numero2in")
const numero3in = document.getElementById("numero3in")

function nombre() {

    const n1 = parseFloat(numero1in.value)
    const n2 = parseFloat(numero2in.value)
    const n3 = parseFloat(numero3in.value)

    let mostrar1 = false
    let mostrar2 = false
    let mostrar3 = false

    if (n1 > n2 && n1 > n3) {
        mostrar1 = true
    } else if (n2 > n1 && n2 > n3) {
        mostrar2 = true
    } else if (n3 > n1 && n3 > n2) {
        mostrar3 = true
    } else if (n1 == n2 && n1 > n3) {
        mostrar1 = true
        mostrar2 = true
    } else if (n1 == n2 && n1 > n3) {
        mostrar1 = true
        mostrar2 = true
    } else if (n2 == n3 && n2 > n1) {
        mostrar2 = true
        mostrar3 = true
    } else if (n1 == n3 && n1 > n2) {
        mostrar1 = true
        mostrar3 = true
    }


    else {
        mostrar1 = true
        mostrar2 = true
        mostrar3 = true
    }

    if (mostrar1 == true) {
        numero1in.classList.add("mayor")
        numero1in.classList.remove("menor")
    } else {
        numero1in.classList.remove("mayor")
        numero1in.classList.add("menor")
    }

    if (mostrar2 == true) {
        numero2in.classList.add("mayor")
        numero2in.classList.remove("menor")
    } else {
        numero2in.classList.remove("mayor")
        numero2in.classList.add("menor")
    }

    if (mostrar3 == true) {
        numero3in.classList.add("mayor")
        numero3in.classList.remove("menor")
    } else {
        numero3in.classList.remove("mayor")
        numero3in.classList.add("menor")
    }

    if (mostrar1 == true && mostrar2 == true && mostrar3 == true){
        numero1in.classList.add("iguales")
        numero1in.classList.remove("mayor")
        numero1in.classList.remove("menor")
        numero2in.classList.add("iguales")
        numero2in.classList.remove("mayor")
        numero2in.classList.remove("menor")
        numero3in.classList.add("iguales")
        numero3in.classList.remove("mayor")
        numero3in.classList.remove("menor")
    } else{
        numero1in.classList.remove("iguales")
        numero2in.classList.remove("iguales")
        numero3in.classList.remove("iguales")
    
    }
        
}
numero1in.addEventListener("input", nombre)
numero2in.addEventListener("input", nombre)
numero3in.addEventListener("input", nombre)