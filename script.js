function mostrarMensaje(){

    let mensaje = document.getElementById("mensaje");
    let regalo = document.getElementById("regalo");

    regalo.classList.toggle("abierto");

    if(mensaje.style.display == "block"){
        mensaje.style.display = "none";
    }else{
        mensaje.style.display = "block";
    }

}