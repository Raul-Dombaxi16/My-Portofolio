let h=document.querySelectorAll(`.date-portofolio`);

h.forEach(function(a){
 a.textContent= new Date().getFullYear();


})

const btnMenu = document.querySelector(".btn-header");
const menu = document.querySelector(".header ul");

btnMenu.addEventListener("click", () => {

    menu.classList.toggle("ative");

    const aberto = menu.classList.contains("ative");


    btnMenu.innerHTML = aberto
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';

});

let projectosLista = document.querySelector(".projetos-lista");

projectosLista.innerHTML=`<!-- PROJECTO 01 -->
        <article class="projeto">
            <div class="projeto-imagem">
                <img src="img/calculadora.png" alt="Pré-visualização da Calculadora Web">
                <span class="projeto-numero">01</span>
            </div>

            <div class="projeto-conteudo">
                <span class="projeto-categoria">JAVASCRIPT</span>
                <h3>Calculadora Web</h3>
                <p>Calculadora desenvolvida para praticar lógica de programação, eventos e manipulação do DOM.</p>

                <div class="tecnologias-projeto">
                    <span>HTML</span><span>CSS</span><span>JavaScript</span>
                </div>

                <div class="projeto-acoes">
                    <a href="projectos/calculadora.html" target="_blank" rel="noopener noreferrer">
                        Ver projeto <i class="fa-solid fa-arrow-up-right-from-square"></i>
                    </a>
                    <a href="#" class="link-codigo" target="_blank" rel="noopener noreferrer" aria-label="Ver código da Calculadora no GitHub">
                        <i class="fa-brands fa-github"></i>
                    </a>
                </div>
            </div>
        </article>

        <!-- PROJECTO 02 -->
        <article class="projeto">
            <div class="projeto-imagem">
                <img src="img/time.png" alt="Pré-visualização do Controlador do Tempo">
                <span class="projeto-numero">02</span>
            </div>

            <div class="projeto-conteudo">
                <span class="projeto-categoria">JAVASCRIPT</span>
                <h3>Controlador do Tempo</h3>
                <p>Aplicação criada para exercitar algoritmos e manipulação do DOM através de um relógio controlável.</p>

                <div class="tecnologias-projeto">
                    <span>HTML</span><span>CSS</span><span>JavaScript</span>
                </div>

                <div class="projeto-acoes">
                    <a href="projectos/relogio.html" target="_blank" rel="noopener noreferrer">
                        Ver projeto <i class="fa-solid fa-arrow-up-right-from-square"></i>
                    </a>
                    <a href="#" class="link-codigo" target="_blank" rel="noopener noreferrer" aria-label="Ver código do Controlador do Tempo no GitHub">
                        <i class="fa-brands fa-github"></i>
                    </a>
                </div>
            </div>
        </article>

        <!-- PROJECTO 03 -->
        <article class="projeto">
            <div class="projeto-imagem">
                <img src="projectos/img/idade.png" alt="Pré-visualização do Conversor de Idade">
                <span class="projeto-numero">03</span>
            </div>

            <div class="projeto-conteudo">
                <span class="projeto-categoria">JAVASCRIPT</span>
                <h3>Conversor de Idade</h3>
                <p>Aplicação que utiliza formulários e JavaScript para processar dados e apresentar resultados.</p>

                <div class="tecnologias-projeto">
                    <span>HTML</span><span>CSS</span><span>JavaScript</span>
                </div>

                <div class="projeto-acoes">
                    <a href="#" target="_blank" rel="noopener noreferrer">
                        Ver projeto <i class="fa-solid fa-arrow-up-right-from-square"></i>
                    </a>
                    <a href="#" class="link-codigo" target="_blank" rel="noopener noreferrer" aria-label="Ver código do Conversor de Idade no GitHub">
                        <i class="fa-brands fa-github"></i>
                    </a>
                </div>
            </div>
        </article>

        <!-- PROJECTO 04 -->
        <article class="projeto">
            <div class="projeto-imagem">
                <img src="img/deepnet.png" alt="Pré-visualização do website DeepNet">
                <span class="projeto-numero">04</span>
            </div>

            <div class="projeto-conteudo">
                <span class="projeto-categoria">WEBSITE COMERCIAL</span>
                <h3>DeepNet</h3>
                <p>Landing page desenvolvida para apresentar serviços de internet e produtos da marca.</p>

                <div class="tecnologias-projeto">
                    <span>HTML</span><span>CSS</span><span>JavaScript</span>
                </div>

                <div class="projeto-acoes">
                    <a href="https://deepnet-fibra.netlify.app" target="_blank" rel="noopener noreferrer">
                        Ver projeto <i class="fa-solid fa-arrow-up-right-from-square"></i>
                    </a>
                    <a href="#" class="link-codigo" target="_blank" rel="noopener noreferrer" aria-label="Ver código da DeepNet no GitHub">
                        <i class="fa-brands fa-github"></i>
                    </a>
                </div>
            </div>
        </article>

        <!-- PROJECTO 05 -->
        <article class="projeto">
            <div class="projeto-imagem">
                <img src="img/quineus.png" alt="Pré-visualização do portal IMPPQ">
                <span class="projeto-numero">05</span>
            </div>

            <div class="projeto-conteudo">
                <span class="projeto-categoria">DESENVOLVIMENTO WEB</span>
                <h3>IMPPQ</h3>
                <p>Portal escolar em desenvolvimento, concebido para apresentar informações e serviços da instituição.</p>

                <div class="tecnologias-projeto">
                    <span>HTML</span><span>CSS</span><span>JavaScript</span>
                </div>

                <div class="projeto-acoes">
                    <a href="https://projecto-quineus-visual.vercel.app" target="_blank" rel="noopener noreferrer">
                        Ver projeto <i class="fa-solid fa-arrow-up-right-from-square"></i>
                    </a>
                    <a href="#" class="link-codigo" target="_blank" rel="noopener noreferrer" aria-label="Ver código do IMPPQ no GitHub">
                        <i class="fa-brands fa-github"></i>
                    </a>
                </div>
            </div>
        </article>

        <!-- PROJECTO 06 -->
        <article class="projeto">
            <div class="projeto-imagem">
                <img src="img/cafetaria.png" alt="Pré-visualização da Cafetaria Horizonte">
                <span class="projeto-numero">06</span>
            </div>

            <div class="projeto-conteudo">
                <span class="projeto-categoria">WEBSITE COMERCIAL</span>
                <h3>Cafetaria Horizonte</h3>
                <p>Website desenvolvido para apresentar os produtos, serviços e identidade da cafetaria.</p>

                <div class="tecnologias-projeto">
                    <span>HTML</span><span>CSS</span><span>JavaScript</span>
                </div>

                <div class="projeto-acoes">
                    <a href="https://cafetaria-horizonte.netlify.app/" target="_blank" rel="noopener noreferrer">
                        Ver projeto <i class="fa-solid fa-arrow-up-right-from-square"></i>
                    </a>
                    <a href="#" class="link-codigo" target="_blank" rel="noopener noreferrer" aria-label="Ver código da Cafetaria Horizonte no GitHub">
                        <i class="fa-brands fa-github"></i>
                    </a>
                </div>
            </div>
        </article>

        <!-- PROJECTO 07 -->
        <article class="projeto">
            <div class="projeto-imagem">
                <img src="img/apple.png" alt="Pré-visualização do Apple Clone">
                <span class="projeto-numero">07</span>
            </div>

            <div class="projeto-conteudo">
                <span class="projeto-categoria">FRONT-END</span>
                <h3>Apple Clone</h3>
                <p>Projeto desenvolvido para praticar front-end através da recriação de uma interface web moderna.</p>

                <div class="tecnologias-projeto">
                    <span>HTML</span><span>CSS</span><span>JavaScript</span>
                </div>

                <div class="projeto-acoes">
                    <a href="projectos/site-apple-clone/index.html" target="_blank" rel="noopener noreferrer">
                        Ver projeto <i class="fa-solid fa-arrow-up-right-from-square"></i>
                    </a>
                    <a href="#" class="link-codigo" target="_blank" rel="noopener noreferrer" aria-label="Ver código do Apple Clone no GitHub">
                        <i class="fa-brands fa-github"></i>
                    </a>
                </div>
            </div>
        </article>`