function teste() {
    const hoje = new Date();

    let dia = "dia:" + hoje.getDate();

    let mes = "mes" + hoje.getMonth() + 1;

    let ano = "ano" + hoje.getFullYear();

    document.getElementById("dia").innerText = dia;

    document.getElementById("mes").innerText = mes;

    document.getElementById("ano").innerText = ano;
}

function dominioEmail() {

    let email = document.getElementById("email").value;

    let partes = email.split ("@");

    let dominio = partes[1]

    document.getElementById("dominio").innerText = dominio;
}

function placaCarro() {

    let placa = document.getElementById("placa").value;

    let partesP = placa.split ("-");

    let placaN = partesP[2]

    document.getElementById("placa").innerText = placaN;
}