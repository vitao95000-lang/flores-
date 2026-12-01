document.addEventListener("DOMContentLoaded", () => {
    const bokehContainer = document.getElementById("bokeh");
    const chuvaFloresContainer = document.getElementById("chuva-flores");
    const buque = document.getElementById("buque");

    const coresBokeh = [
        "rgba(255, 255, 255, 0.14)",
        "rgba(224, 170, 255, 0.18)",
        "rgba(199, 125, 255, 0.15)",
        "rgba(243, 213, 255, 0.14)"
    ];

    const tonsFlorzinha = ["#ffffff", "#f8f9fa", "#f3e8ff", "#e9edc9"];

    function criarMiniFlorSVG(tamanho, corPetala) {
        const ns = "http://www.w3.org/2000/svg";
        const svg = document.createElementNS(ns, "svg");
        svg.setAttribute("width", tamanho);
        svg.setAttribute("height", tamanho);
        svg.setAttribute("viewBox", "-24 -24 48 48");

        for (let i = 0; i < 5; i++) {
            const petala = document.createElementNS(ns, "path");
            petala.setAttribute(
                "d",
                "M 0 -2 C -7 -9 -8 -19 0 -21 C 8 -19 7 -9 0 -2 Z"
            );
            petala.setAttribute("fill", corPetala);
            petala.setAttribute("stroke", "#d8b4fe");
            petala.setAttribute("stroke-width", "0.8");
            petala.setAttribute("transform", `rotate(${i * 72})`);
            svg.appendChild(petala);
        }

        const miolo = document.createElementNS(ns, "circle");
        miolo.setAttribute("cx", "0");
        miolo.setAttribute("cy", "0");
        miolo.setAttribute("r", "4.5");
        miolo.setAttribute("fill", "#d9ed92");
        miolo.setAttribute("stroke", "#8ab034");
        miolo.setAttribute("stroke-width", "0.8");
        svg.appendChild(miolo);

        return svg;
    }

    
    function criarBolhaBokeh() {
        const bolha = document.createElement("div");
        bolha.classList.add("bokeh-bolha");

        const tamanho = Math.random() * 44 + 18;
        const posX = Math.random() * window.innerWidth;
        const posY = Math.random() * window.innerHeight;
        const duracao = Math.random() * 8 + 8;
        const cor = coresBokeh[Math.floor(Math.random() * coresBokeh.length)];

        bolha.style.width = `${tamanho}px`;
        bolha.style.height = `${tamanho}px`;
        bolha.style.left = `${posX}px`;
        bolha.style.top = `${posY}px`;
        bolha.style.backgroundColor = cor;
        bolha.style.animationDuration = `${duracao}s`;

        bokehContainer.appendChild(bolha);

        setTimeout(() => {
            bolha.remove();
        }, duracao * 1000);
    }

    for (let i = 0; i < 16; i++) {
        setTimeout(criarBolhaBokeh, i * 400);
    }
    setInterval(criarBolhaBokeh, 1000);

   
    // 2. Flores contínuas do fundo (quantidade aumentada)
    function criarFlorFundo() {
        if (!chuvaFloresContainer) return;

        const wrapper = document.createElement("div");
        wrapper.classList.add("flor-caindo");

        const tamanho = Math.random() * 10 + 22;
        const posX = Math.random() * window.innerWidth;
        const duracao = Math.random() * 6 + 7;
        const derivaX = (Math.random() - 0.5) * 90;
        const giro = (Math.random() - 0.5) * 320;
        const cor = tonsFlorzinha[Math.floor(Math.random() * tonsFlorzinha.length)];

        wrapper.style.left = `${posX}px`;
        wrapper.style.animationDuration = `${duracao}s`;
        wrapper.style.setProperty("--deriva-x", `${derivaX}px`);
        wrapper.style.setProperty("--giro", `${giro}deg`);

        wrapper.appendChild(criarMiniFlorSVG(tamanho, cor));
        chuvaFloresContainer.appendChild(wrapper);

        setTimeout(() => {
            wrapper.remove();
        }, duracao * 1000);
    }

    for (let i = 0; i < 16; i++) {
        setTimeout(criarFlorFundo, i * 400);
    }
    setInterval(criarFlorFundo, 650);
   
    function soltarFloresClique(x, y) {
        const quantidade = 16;

        for (let i = 0; i < quantidade; i++) {
            const flor = document.createElement("div");
            flor.classList.add("flor-clique");

            const tamanho = Math.random() * 8 + 20;
            const espalharX = (Math.random() - 0.5) * 260;
            const quedaY = Math.random() * 240 + 180;
            const giro = (Math.random() - 0.5) * 260;
            const duracao = Math.random() * 4 + 7;
            const cor = tonsFlorzinha[Math.floor(Math.random() * tonsFlorzinha.length)];

            const inicioX = x + (Math.random() - 0.5) * 50;
            const inicioY = y + (Math.random() - 0.5) * 30;

            flor.style.left = `${inicioX}px`;
            flor.style.top = `${inicioY}px`;
            flor.style.animationDuration = `${duracao}s`;
            flor.style.setProperty("--cx", `${espalharX}px`);
            flor.style.setProperty("--cy", `${quedaY}px`);
            flor.style.setProperty("--crot", `${giro}deg`);

            flor.appendChild(criarMiniFlorSVG(tamanho, cor));
            document.body.appendChild(flor);

            setTimeout(() => {
                flor.remove();
            }, duracao * 1000);
        }
    }

    document.addEventListener("click", (e) => {
        if (buque.contains(e.target)) {
            buque.classList.add("toque-suave");
            setTimeout(() => {
                buque.classList.remove("toque-suave");
            }, 350);
            return;
        }

        soltarFloresClique(e.clientX, e.clientY);
    });
});