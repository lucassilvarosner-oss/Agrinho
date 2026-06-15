document.addEventListener('DOMContentLoaded', () => {
    
    /* ==========================================================================
       1. CONTROLE DE ACESSIBILIDADE (FONTE & CONTRASTE)
       ========================================================================== */
    let currentFontSize = 16;
    const rootHtml = document.documentElement;
    const btnIncrease = document.getElementById('btn-font-increase');
    const btnDecrease = document.getElementById('btn-font-decrease');
    const btnContrast = document.getElementById('btn-contrast');

    btnIncrease.addEventListener('click', () => {
        if (currentFontSize < 24) {
            currentFontSize += 1;
            rootHtml.style.fontSize = `${currentFontSize}px`;
        }
    });

    btnDecrease.addEventListener('click', () => {
        if (currentFontSize > 12) {
            currentFontSize -= 1;
            rootHtml.style.fontSize = `${currentFontSize}px`;
        }
    });

    btnContrast.addEventListener('click', () => {
        document.body.classList.toggle('high-contrast');
    });


    /* ==========================================================================
       2. COMPONENTE CARROSSEL (RENDERIZAÇÃO POR OBJETO)
       ========================================================================== */
    const testimonialsData = [
        {
            text: "O uso de inteligência nos dados climáticos me permitiu continuar a tradição da fazenda da minha família com o triplo de faturamento.",
            name: "Mateus Silva",
            role: "Produtor de Precisão - 24 anos"
        },
        {
            text: "A implementação de drones mudou radicalmente nosso dia a dia. Identificamos pragas em minutos, reduzindo desperdícios.",
            name: "Camila Rocha",
            role: "Engenheira Agrônoma - 27 anos"
        },
        {
            text: "Com a capacitação técnica correta, percebi que o campo oferece mais oportunidades de inovação que os grandes centros urbanos.",
            name: "Lucas Fernandes",
            role: "Gestor de Tecnologia Agro - 22 anos"
        }
    ];

    const carouselContainer = document.getElementById('carousel-container');
    
    testimonialsData.forEach(item => {
        const itemElement = document.createElement('div');
        itemElement.classList.add('carousel-item');
        itemElement.innerHTML = `
            <p class="testimonial-text">"${item.text}"</p>
            <div class="testimonial-author">
                <img src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='50' height='50' viewBox='0 0 24 24' fill='%232e7d32'><path d='M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z'/></svg>" alt="Avatar">
                <h4>${item.name}</h4>
                <span>${item.role}</span>
            </div>
        `;
        carouselContainer.appendChild(itemElement);
    });

    let currentIndex = 0;
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');

    function updateCarousel() {
        carouselContainer.style.transform = `translateX(-${currentIndex * 100}%)`;
    }

    nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) < testimonialsData.length ? currentIndex + 1 : 0;
        updateCarousel();
    });

    prevBtn.addEventListener('click', () => {
        currentIndex = (currentIndex - 1) >= 0 ? currentIndex - 1 : testimonialsData.length - 1;
        updateCarousel();
    });


    /* ==========================================================================
       3. COMPONENTE ACORDEÃO (RENDERIZAÇÃO POR OBJETO)
       ========================================================================== */
    const faqData = [
        {
            question: "Quais são as principais tecnologias aplicadas hoje no campo?",
            answer: "Atualmente, destacam-se o uso de drones para mapeamento e pulverização, sensores de umidade de solo IoT, tratores autônomos guiados por GPS e plataformas SaaS de inteligência artificial para previsão de safras."
        },
        {
            question: "Como os jovens podem começar a se capacitar para o agronegócio moderno?",
            answer: "Existem cursos técnicos especializados em agrotecnologia, engenharia agronômica focada em dados e capacitações online oferecidas por institutos de pesquisa agrícola focadas em transformação digital do campo."
        },
        {
            question: "O campo realmente oferece sustentabilidade financeira?",
            answer: "Sim. A agricultura de precisão reduz drasticamente os custos operacionais de insumos ao mesmo tempo em que eleva a produtividade, tornando a atividade altamente lucrativa e atraente para jovens investidores."
        }
    ];

    const accordionContainer = document.getElementById('accordion-container');

    faqData.forEach((item, index) => {
        const accordionItem = document.createElement('div');
        accordionItem.classList.add('accordion-item');
        
        accordionItem.innerHTML = `
            <button class="accordion-header" id="accordion-header-${index}" aria-expanded="false" aria-controls="accordion-content-${index}">
                <span>${item.question}</span>
                <i class="fa-solid fa-chevron-down accordion-icon"></i>
            </button>
            <div class="accordion-content" id="accordion-content-${index}" role="region" aria-labelledby="accordion-header-${index}">
                <p>${item.answer}</p>
            </div>
        `;
        
        accordionContainer.appendChild(accordionItem);
    });

    const headers = document.querySelectorAll('.accordion-header');

    headers.forEach(header => {
        header.addEventListener('click', function() {
            const currentItem = this.parentElement;
            const content = this.nextElementSibling;
            const isExpanded = this.getAttribute('aria-expanded') === 'true';

            // Fecha todos os outros itens ativos
            document.querySelectorAll('.accordion-item').forEach(item => {
                if (item !== currentItem) {
                    item.classList.remove('active');
                    item.querySelector('.accordion-content').style.maxHeight = null;
                    item.querySelector('.accordion-header').setAttribute('aria-expanded', 'false');
                }
            });

            // Alterna o item atual
            currentItem.classList.toggle('active');
            if (currentItem.classList.contains('active')) {
                content.style.maxHeight = content.scrollHeight + "px";
                this.setAttribute('aria-expanded', 'true');
            } else {
                content.style.maxHeight = null;
                this.setAttribute('aria-expanded', 'false');
            }
        });
    });
});