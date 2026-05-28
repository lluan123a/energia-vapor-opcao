// ========== DADOS DAS IMAGENS ==========
var timelineImages = [
    {
        src: 'imagens/eolipila.png',
        caption: 'Eolipila de Heron de Alexandria - O primeiro dispositivo a vapor da historia (Seculo I d.C.)',
        alt: 'Ilustracao da Eolipila, esfera metalica que girava com vapor'
    },
    {
        src: 'imagens/revolucao-industrial.png',
        caption: 'Maquinas a vapor durante a Revolucao Industrial - Fabricas do Seculo XVIII',
        alt: 'Maquinas a vapor em uma fabrica durante a Revolucao Industrial'
    },
    {
        src: 'imagens/locomotiva.png',
        caption: 'Locomotiva a vapor - A revolucao nos transportes do Seculo XIX',
        alt: 'Locomotiva a vapor antiga nos trilhos'
    },
    {
        src: 'imagens/comparacao-carvao.png',
        caption: 'Comparacao: Carvao Vegetal (esquerda) vs Carvao Mineral (direita) - Origem, aparencia e impacto ambiental',
        alt: 'Comparacao visual entre carvao vegetal e carvao mineral'
    },
    {
        src: 'imagens/pioneiros.png',
        caption: 'Galeria dos Pioneiros - Heron, Savery, Newcomen, Watt, Trevithick, Stephenson e Parsons',
        alt: 'Galeria com todos os pioneiros da energia a vapor'
    },
    {
        src: 'imagens/usina-termeletrica.png',
        caption: 'Usina Termoeletrica - Infraestrutura de geracao de energia por combustao',
        alt: 'Vista de uma usina termeletrica em funcionamento'
    }
];

var modalOverlay = document.getElementById('modalOverlay');
var modalImage = document.getElementById('modalImage');
var modalCaption = document.getElementById('modalCaption');
var modalClose = document.getElementById('modalClose');
var modalPrev = document.getElementById('modalPrev');
var modalNext = document.getElementById('modalNext');
var modalCounter = document.getElementById('modalCounter');

var currentImageIndex = 0;
var totalImages = timelineImages.length;

// ========== VERIFICACAO DA LOGO ==========
var schoolLogo = document.getElementById('schoolLogo');
var footerLogo = document.getElementById('footerLogo');

function handleLogoError(imgElement) {
    imgElement.style.display = 'none';
    var container = imgElement.parentElement;
    var fallback = container.querySelector('.logo-fallback');
    if (!fallback) {
        fallback = document.createElement('span');
        fallback.className = 'logo-fallback';
        fallback.innerHTML = '&#9881;';
        fallback.style.cssText = 'font-size: 1.4rem; color: #e8c970; animation: gear-spin 10s linear infinite;';
        container.appendChild(fallback);
    }
}

if (schoolLogo) {
    schoolLogo.addEventListener('error', function() {
        handleLogoError(schoolLogo);
    });
}

if (footerLogo) {
    footerLogo.addEventListener('error', function() {
        handleLogoError(footerLogo);
    });
}

// ========== FUNCOES DO MODAL ==========
function openModal(index) {
    currentImageIndex = index;
    updateModalContent();
    modalOverlay.classList.add('active');
    document.body.classList.add('modal-open');
    updateNavButtons();
}

function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.classList.remove('modal-open');
}

function updateModalContent() {
    var imageData = timelineImages[currentImageIndex];
    
    var placeholder = document.querySelector('.modal-image-placeholder');
    if (placeholder) {
        placeholder.remove();
    }
    
    modalImage.style.display = 'block';
    modalImage.src = imageData.src;
    modalImage.alt = imageData.alt;
    
    modalCaption.textContent = imageData.caption;
    
    modalCounter.textContent = (currentImageIndex + 1) + ' / ' + totalImages;
    
    updateNavButtons();
}

function updateNavButtons() {
    modalPrev.disabled = currentImageIndex === 0;
    modalNext.disabled = currentImageIndex === totalImages - 1;
    
    if (currentImageIndex === 0) {
        modalPrev.style.opacity = '0.25';
        modalPrev.style.cursor = 'not-allowed';
    } else {
        modalPrev.style.opacity = '1';
        modalPrev.style.cursor = 'pointer';
    }
    
    if (currentImageIndex === totalImages - 1) {
        modalNext.style.opacity = '0.25';
        modalNext.style.cursor = 'not-allowed';
    } else {
        modalNext.style.opacity = '1';
        modalNext.style.cursor = 'pointer';
    }
}

function nextImage() {
    if (currentImageIndex < totalImages - 1) {
        currentImageIndex++;
        updateModalContent();
    }
}

function prevImage() {
    if (currentImageIndex > 0) {
        currentImageIndex--;
        updateModalContent();
    }
}

// ========== EVENTOS DOS CARDS CLICAVEIS DA TIMELINE ==========
var clickableCards = document.querySelectorAll('.clickable-card');
clickableCards.forEach(function(card) {
    card.addEventListener('click', function() {
        var imageIndex = parseInt(this.getAttribute('data-image-index'));
        if (!isNaN(imageIndex) && imageIndex >= 0 && imageIndex < totalImages) {
            openModal(imageIndex);
        }
    });
    card.style.cursor = 'pointer';
});

// ========== EVENTO DO VS CLICAVEL ==========
var vsElement = document.querySelector('.clickable-vs');
if (vsElement) {
    vsElement.addEventListener('click', function() {
        var imageIndex = parseInt(this.getAttribute('data-image-index'));
        if (!isNaN(imageIndex) && imageIndex >= 0 && imageIndex < totalImages) {
            openModal(imageIndex);
        }
    });
}

// ========== EVENTO DO BOTAO DOS PIONEIROS ==========
var pioneersBtn = document.querySelector('.pioneers-gallery-btn');
if (pioneersBtn) {
    pioneersBtn.addEventListener('click', function() {
        var imageIndex = parseInt(this.getAttribute('data-image-index'));
        if (!isNaN(imageIndex) && imageIndex >= 0 && imageIndex < totalImages) {
            openModal(imageIndex);
        }
    });
}

// ========== EVENTO DO BOTAO DA TERMOELETRICA ==========
var termoBtn = document.querySelector('.termo-gallery-btn');
if (termoBtn) {
    termoBtn.addEventListener('click', function() {
        var imageIndex = parseInt(this.getAttribute('data-image-index'));
        if (!isNaN(imageIndex) && imageIndex >= 0 && imageIndex < totalImages) {
            openModal(imageIndex);
        }
    });
}

// ========== EVENTOS DO MODAL ==========
modalClose.addEventListener('click', closeModal);
modalNext.addEventListener('click', nextImage);
modalPrev.addEventListener('click', prevImage);

modalOverlay.addEventListener('click', function(e) {
    if (e.target === modalOverlay) {
        closeModal();
    }
});

// ========== NAVEGACAO POR TECLADO ==========
document.addEventListener('keydown', function(e) {
    if (!modalOverlay.classList.contains('active')) return;
    
    switch(e.key) {
        case 'Escape':
            closeModal();
            break;
        case 'ArrowRight':
            nextImage();
            break;
        case 'ArrowLeft':
            prevImage();
            break;
    }
});

// ========== ERRO DE CARREGAMENTO DE IMAGEM ==========
modalImage.addEventListener('error', function() {
    var imageData = timelineImages[currentImageIndex];
    var wrapper = document.querySelector('.modal-image-wrapper');
    
    modalImage.style.display = 'none';
    
    var placeholder = wrapper.querySelector('.modal-image-placeholder');
    
    if (!placeholder) {
        placeholder = document.createElement('div');
        placeholder.className = 'modal-image-placeholder';
        placeholder.innerHTML = 
            '<span class="placeholder-icon">&#128444;</span>' +
            '<span class="placeholder-text">' +
                'Imagem nao encontrada<br>' +
                '<small style="color: #706e6a; font-size: 0.8rem;">' +
                    'Coloque sua imagem em: ' + imageData.src +
                '</small>' +
            '</span>';
        wrapper.appendChild(placeholder);
    }
});

modalImage.addEventListener('load', function() {
    modalImage.style.display = 'block';
    var placeholder = document.querySelector('.modal-image-placeholder');
    if (placeholder) {
        placeholder.remove();
    }
});

// ========== MENU MOBILE ==========
var mobileMenuBtn = document.querySelector('.mobile-menu-btn');
var navLinks = document.querySelector('.nav-links');

mobileMenuBtn.addEventListener('click', function() {
    navLinks.classList.toggle('active');
    var spans = mobileMenuBtn.querySelectorAll('span');
    spans.forEach(function(span) {
        span.classList.toggle('active');
    });
});

var navLinkElements = document.querySelectorAll('.nav-link');
navLinkElements.forEach(function(link) {
    link.addEventListener('click', function() {
        navLinks.classList.remove('active');
    });
});

// ========== NAVBAR COM EFEITO DE SCROLL ==========
var navbar = document.querySelector('.navbar');
var lastScroll = 0;

window.addEventListener('scroll', function() {
    var currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// ========== ANIMACAO DE REVEAL AO SCROLL ==========
var observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

var elementsToObserve = document.querySelectorAll('.timeline-card, .pioneiro-card, .carvao-card, .termo-card, .beneficio-item, .maleficio-item');
elementsToObserve.forEach(function(el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
    observer.observe(el);
});

// ========== EFEITO DE DIGITACAO PARA O SUBTITULO ==========
var heroSubtitle = document.querySelector('.hero-subtitle');
if (heroSubtitle) {
    var originalText = heroSubtitle.textContent;
    heroSubtitle.textContent = '';
    heroSubtitle.style.opacity = '1';
    
    var charIndex = 0;
    var typeInterval = setInterval(function() {
        if (charIndex < originalText.length) {
            heroSubtitle.textContent += originalText.charAt(charIndex);
            charIndex++;
        } else {
            clearInterval(typeInterval);
        }
    }, 30);
}

// ========== LINKS SUAVES ==========
var anchorLinks = document.querySelectorAll('a[href*="index.html"]');
anchorLinks.forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
        var href = this.getAttribute('href');
        var hashIndex = href.indexOf('index.html');
        if (hashIndex !== -1) {
            var targetId = href.substring(hashIndex + 10);
            var target = document.getElementById(targetId);
            if (target) {
                e.preventDefault();
                var offsetTop = target.offsetTop - 84;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        }
    });
});

