const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
const socket = new WebSocket(`${protocol}//${window.location.host}`);

document.addEventListener("DOMContentLoaded", () => {
    let temp = document.getElementById("temp")
    let umid = document.getElementById("umidade")
    let data = document.getElementById("data")
    let qtdPessoas = document.getElementById("contador")


    socket.onmessage = event => {
        const dados = event.data.split(",")
        
        temp.innerHTML = dados[0] + " °C"
        umid.innerHTML = dados[1]
        data.innerHTML = dados[2]
        qtdPessoas.innerHTML = dados[3]
    }
})