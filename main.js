function mensaje() {
    alert("La IA te está observando...");
}

function ampliar(img) {
    const visor = document.getElementById("visor");
    const visorImg = document.getElementById("visor-img");

    visor.style.display = "flex";
    visorImg.src = img.src;
}

function cerrarVisor() {
    document.getElementById("visor").style.display = "none";
}