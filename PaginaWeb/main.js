// Datos de los productos con precios por presentación
const productos = [
    {
        id: 1,
        nombre: "Pasta Frola Clásica",
        descripcion: "Deliciosa pasta frola rellena de membrillo o batata",
        categoria: "tartas",
        imagen: "https://images.unsplash.com/photo-1623241898325-86e78d4ba1b3?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        precios: {
            individual: "$300",
            grande: "$1200",
            eventos: "$1000 (mín. 10 unidades)"
        }
    },
    {
        id: 2,
        nombre: "Tarta de Coco",
        descripcion: "Exquisita tarta de coco con dulce de leche",
        categoria: "tartas",
        imagen: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        precios: {
            individual: "$350",
            grande: "$1500",
            eventos: "$1300 (mín. 10 unidades)"
        }
    },
    {
        id: 3,
        nombre: "Tarta Valeria",
        descripcion: "Tarta tradicional con un toque especial",
        categoria: "tartas",
        imagen: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        precios: {
            individual: "$320",
            grande: "$1400",
            eventos: "$1200 (mín. 10 unidades)"
        }
    },
    {
        id: 4,
        nombre: "Lemon Pie",
        descripcion: "Clásico lemon pie con merengue italiano",
        categoria: "tartas",
        imagen: "https://images.unsplash.com/photo-1488477181946-6428a0291777?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        precios: {
            individual: "$380",
            grande: "$1600",
            eventos: "$1400 (mín. 10 unidades)"
        }
    },
    {
        id: 5,
        nombre: "Tartas Frutales",
        descripcion: "Tartas con frutas de estación frescas",
        categoria: "tartas",
        imagen: "https://images.unsplash.com/photo-1567306301408-9b74779a11af?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        precios: {
            individual: "$400",
            grande: "$1700",
            eventos: "$1500 (mín. 10 unidades)"
        }
    },
    {
        id: 6,
        nombre: "Tarta de Ricota",
        descripcion: "Suave tarta de ricota con pasas de uva",
        categoria: "tartas",
        imagen: "https://images.unsplash.com/photo-1547414368-ac947d00b91d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        precios: {
            individual: "$320",
            grande: "$1400",
            eventos: "$1200 (mín. 10 unidades)"
        }
    },
    {
        id: 7,
        nombre: "Cheesecake",
        descripcion: "Clásico cheesecake con base de galletitas",
        categoria: "postres",
        imagen: "https://images.unsplash.com/photo-1524351199678-941a58a3df50?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        precios: {
            individual: "$450",
            grande: "$1800",
            eventos: "$1600 (mín. 10 unidades)"
        }
    },
    {
        id: 8,
        nombre: "Tiramisú",
        descripcion: "Postre italiano con café y cacao",
        categoria: "postres",
        imagen: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        precios: {
            individual: "$400",
            grande: "$1600",
            eventos: "$1400 (mín. 10 unidades)"
        }
    },
    {
        id: 9,
        nombre: "Chocotorta",
        descripcion: "Torta argentina con galletitas de chocolate y dulce de leche",
        categoria: "postres",
        imagen: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        precios: {
            individual: "$380",
            grande: "$1500",
            eventos: "$1300 (mín. 10 unidades)"
        }
    },
    {
        id: 10,
        nombre: "Flan Casero",
        descripcion: "Tradicional flan casero con dulce de leche o crema",
        categoria: "postres",
        imagen: "https://images.unsplash.com/photo-1623334044303-241021148842?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        precios: {
            individual: "$250",
            grande: "$900",
            eventos: "$700 (mín. 10 unidades)"
        }
    },
    {
        id: 11,
        nombre: "Budín de Pan",
        descripcion: "Clásico budín de pan con caramelo",
        categoria: "postres",
        imagen: "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        precios: {
            individual: "$280",
            grande: "$1100",
            eventos: "$900 (mín. 10 unidades)"
        }
    },
    {
        id: 12,
        nombre: "Budines Varios",
        descripcion: "Budines de diferentes sabores: limón, naranja, chocolate",
        categoria: "postres",
        imagen: "https://images.unsplash.com/photo-1571115764595-644a1f56a55c?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        precios: {
            individual: "$330",
            grande: "$1300",
            eventos: "$1100 (mín. 10 unidades)"
        }
    },
    {
        id: 13,
        nombre: "Alfajores",
        descripcion: "Alfajores de maicena o bañados en chocolate",
        categoria: "dulces",
        imagen: "https://images.unsplash.com/photo-1621441857506-b09eec8d5d68?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        precios: {
            individual: "$200 c/u",
            grande: "$1800 (docena)",
            eventos: "$1500 (mín. 3 docenas)"
        }
    },
    {
        id: 14,
        nombre: "Cupcakes",
        descripcion: "Cupcakes decorados con diferentes sabores",
        categoria: "dulces",
        imagen: "https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        precios: {
            individual: "$350 c/u",
            grande: "$3000 (docena)",
            eventos: "$2500 (mín. 2 docenas)"
        }
    },
    {
        id: 15,
        nombre: "Brownie",
        descripcion: "Brownie de chocolate con nueces",
        categoria: "dulces",
        imagen: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        precios: {
            individual: "$300",
            grande: "$800 (porción individual)",
            eventos: "$650 (mín. 10 porciones)"
        }
    },
    {
        id: 16,
        nombre: "Cookies",
        descripcion: "Galletitas caseras de chocolate, avena o vainilla",
        categoria: "dulces",
        imagen: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
        precios: {
            individual: "$150 c/u",
            grande: "$1600 (docena)",
            eventos: "$1300 (mín. 3 docenas)"
        }
    }
];

// Cargar productos en el menú
function cargarProductos(productos) {
    const menuGrid = document.getElementById('menu-grid');
    menuGrid.innerHTML = '';
    
    productos.forEach(producto => {
        const menuItem = document.createElement('div');
        menuItem.classList.add('menu-item', 'fade-in');
        menuItem.setAttribute('data-category', producto.categoria);
        
        menuItem.innerHTML = `
            <div class="menu-item-img">
                <img src="${producto.imagen}" alt="${producto.nombre}">
            </div>
            <div class="menu-item-content">
                <h3>${producto.nombre}</h3>
                <p>${producto.descripcion}</p>
                <span class="price">Desde ${producto.precios.individual}</span>
                <button class="btn-precios">
                    <span>Ver precios por presentación</span>
                    <i class="fas fa-chevron-down"></i>
                </button>
                <div class="precios-detalle">
                    <div class="precio-opcion">
                        <span class="precio-tipo">Individual/Reventa:</span>
                        <span class="precio-valor">${producto.precios.individual}</span>
                    </div>
                    <div class="precio-opcion">
                        <span class="precio-tipo">Grande:</span>
                        <span class="precio-valor">${producto.precios.grande}</span>
                    </div>
                    <div class="precio-opcion">
                        <span class="precio-tipo">Eventos:</span>
                        <span class="precio-valor">${producto.precios.eventos}</span>
                    </div>
                </div>
            </div>
        `;
        
        menuGrid.appendChild(menuItem);
    });
    
    // Agregar event listeners a los botones de precios
    document.querySelectorAll('.btn-precios').forEach(btn => {
        btn.addEventListener('click', function() {
            const preciosDetalle = this.nextElementSibling;
            const icon = this.querySelector('i');
            
            preciosDetalle.classList.toggle('active');
            
            if (preciosDetalle.classList.contains('active')) {
                icon.classList.remove('fa-chevron-down');
                icon.classList.add('fa-chevron-up');
                this.querySelector('span').textContent = 'Ocultar precios';
            } else {
                icon.classList.remove('fa-chevron-up');
                icon.classList.add('fa-chevron-down');
                this.querySelector('span').textContent = 'Ver precios por presentación';
            }
        });
    });
}

// Filtrar productos por categoría
function filtrarProductos(categoria) {
    const menuItems = document.querySelectorAll('.menu-item');
    
    menuItems.forEach(item => {
        if (categoria === 'all' || item.getAttribute('data-category') === categoria) {
            item.style.display = 'block';
            // Agregar retraso para animación
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'translateY(0)';
            }, 100);
        } else {
            item.style.opacity = '0';
            item.style.transform = 'translateY(20px)';
            setTimeout(() => {
                item.style.display = 'none';
            }, 300);
        }
    });
}

// Funcionalidad del modal de presentaciones
function inicializarModalPresentaciones() {
    const modal = document.getElementById('presentacionModal');
    const btnsPresentacion = document.querySelectorAll('.btn-presentacion');
    const closeModal = document.querySelector('.close-modal');
    const formPresentacion = document.getElementById('presentacionForm');
    const modalTitle = document.getElementById('modalTitle');
    const presentacionType = document.getElementById('presentacionType');

    // Abrir modal
    btnsPresentacion.forEach(btn => {
        btn.addEventListener('click', function() {
            const tipo = this.getAttribute('data-presentacion');
            let titulo = '';
            
            switch(tipo) {
                case 'individual':
                    titulo = 'Consulta - Presentación Individual/Reventa';
                    break;
                case 'grande':
                    titulo = 'Consulta - Presentación Grande';
                    break;
                case 'eventos':
                    titulo = 'Consulta - Presentación para Eventos';
                    break;
            }
            
            modalTitle.textContent = titulo;
            presentacionType.value = tipo;
            modal.style.display = 'block';
        });
    });

    // Cerrar modal
    closeModal.addEventListener('click', function() {
        modal.style.display = 'none';
    });

    // Cerrar modal al hacer clic fuera
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });

    // Manejar envío del formulario
    formPresentacion.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const tipo = presentacionType.value;
        let mensaje = '';
        
        switch(tipo) {
            case 'individual':
                mensaje = '¡Gracias por tu interés en nuestra presentación individual/reventa! Te contactaremos pronto para ofrecerte nuestros precios mayoristas.';
                break;
            case 'grande':
                mensaje = '¡Gracias por tu consulta sobre nuestras tartas grandes! Nos comunicaremos contigo para ayudarte a elegir el sabor perfecto.';
                break;
            case 'eventos':
                mensaje = '¡Perfecto! Nuestro equipo de eventos se contactará contigo para planificar tu celebración especial.';
                break;
        }
        
        alert(mensaje);
        modal.style.display = 'none';
        formPresentacion.reset();
    });
}

// Inicializar la página
document.addEventListener('DOMContentLoaded', function() {
    // Cargar todos los productos al inicio
    cargarProductos(productos);
    
    // Configurar filtros
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remover clase active de todos los botones
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Agregar clase active al botón clickeado
            this.classList.add('active');
            
            // Filtrar productos
            const filter = this.getAttribute('data-filter');
            filtrarProductos(filter);
        });
    });
    
    // Smooth scroll para navegación
    document.querySelectorAll('nav a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            window.scrollTo({
                top: targetElement.offsetTop - 70,
                behavior: 'smooth'
            });
        });
    });
    
    // Manejar envío del formulario de contacto
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('¡Gracias por tu mensaje! Te contactaremos pronto.');
            contactForm.reset();
        });
    }
    
    // Inicializar modal de presentaciones
    inicializarModalPresentaciones();
    
    // Efecto de aparición al hacer scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observar elementos para animación
    document.querySelectorAll('.menu-item, .about-content, .contact-content, .presentacion-card').forEach(el => {
        observer.observe(el);
    });
});