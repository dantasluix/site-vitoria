const botaoNao = document.getElementById("nao");
const area = document.querySelector(".botoes");

botaoNao.addEventListener("mouseenter", () => {
    const maxX = area.clientWidth - botaoNao.offsetWidth;
    const maxY = area.clientHeight - botaoNao.offsetHeight;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    botaoNao.style.left = x + "px";
    botaoNao.style.top = y + "px";
});

document.getElementById("sim").addEventListener("click", () => {
    alert("Eu sabia 😌 Vitória cagona confirmada!");
});
