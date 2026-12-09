const botoes = document.querySelectorAll(".btn-curtir");

botoes.forEach((botao) => {
    botao.addEventListener("click", () => {
        const contador = botao.querySelector(".contador");
        let curtidas = Number(contador.textContent);

        if (botao.classList.contains("curtido")) {
            botao.classList.remove("curtido");
            contador.textContent = curtidas - 1;
        } else {
            botao.classList.add("curtido");
            contador.textContent = curtidas + 1;
        }
    });
});