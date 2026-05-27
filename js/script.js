document.addEventListener('DOMContentLoaded', () => {
    // 1. Control de Música Kawaii (CORREGIDO)
    const audio = document.getElementById('audio-kawaii');
    const botonEmoji = document.getElementById('boton-emoji');
    const barraProgreso = document.getElementById('progreso'); // Asegúrate de que coincida con tu HTML

    if (botonEmoji && audio) {
        botonEmoji.addEventListener('click', () => {
            if (audio.paused) {
                audio.play().catch(e => console.log("El navegador bloqueó el auto-play inicial"));
                botonEmoji.textContent = '💖'; // Emoji cuando suena
                botonEmoji.classList.add('reproduciendo'); 
            } else {
                audio.pause();
                botonEmoji.textContent = '😴'; // Emoji en pausa
                botonEmoji.classList.remove('reproduciendo'); 
            }
        });

        // Actualizar barra de progreso
        audio.addEventListener('timeupdate', () => {
            if (audio.duration && barraProgreso) {
                const porcentaje = (audio.currentTime / audio.duration) * 100;
                barraProgreso.style.width = `${porcentaje}%`;
            }
        });

        // Al terminar la canción
        audio.addEventListener('ended', () => {
            botonEmoji.textContent = '⭐';
            botonEmoji.classList.remove('reproduciendo');
            if (barraProgreso) barraProgreso.style.width = '0%';
        });
    }

    // 2. Carrito de Compras
    let carrito = [];
    const btnCarrito = document.getElementById('btn-carrito');
    const carritoPanel = document.getElementById('carrito-panel');
    const carritoContador = document.getElementById('carrito-contador');
    const carritoItems = document.getElementById('carrito-items');
    const carritoTotal = document.getElementById('carrito-total');

    if (btnCarrito) {
        btnCarrito.addEventListener('click', () => {
            carritoPanel.classList.toggle('active');
        });
    }

    // Cerrar carrito al hacer clic fuera
    document.addEventListener('click', (e) => {
        if (carritoPanel && !carritoPanel.contains(e.target) && e.target !== btnCarrito && !e.target.closest('.btn-carrito')) {
            carritoPanel.classList.remove('active');
        }
    });

    // 3. Sistema de Partículas Mágicas
    const floatingContainer = document.getElementById('floating-elements');
    const particles = ['💖', '✨', '🌸', '⭐', '☁️', '🌈', '🎀', '🍭'];

    function createParticle() {
        if (!floatingContainer) return;
        const p = document.createElement('div');
        p.classList.add('particle');
        p.innerText = particles[Math.floor(Math.random() * particles.length)];
        p.style.left = Math.random() * 100 + 'vw';
        p.style.animationDuration = (Math.random() * 4 + 4) + 's';
        p.style.fontSize = (Math.random() * 1.5 + 0.5) + 'rem';
        p.style.filter = `hue-rotate(${Math.random() * 360}deg)`;
        
        floatingContainer.appendChild(p);

        setTimeout(() => {
            p.remove();
        }, 8000);
    }

    setInterval(createParticle, 400);

    // 4. Efecto de Brillo en Cursor (Seguimiento)
    document.addEventListener('mousemove', (e) => {
        if (Math.random() > 0.9) { 
            const spark = document.createElement('div');
            spark.innerText = '✨';
            spark.style.position = 'fixed';
            spark.style.left = e.clientX + 'px';
            spark.style.top = e.clientY + 'px';
            spark.style.pointerEvents = 'none';
            spark.style.fontSize = '1rem';
            spark.style.zIndex = '9999';
            spark.style.transition = 'all 0.8s ease-out';
            document.body.appendChild(spark);

            setTimeout(() => {
                spark.style.transform = 'translateY(-50px) scale(0)';
                spark.style.opacity = '0';
            }, 10);

            setTimeout(() => {
                spark.remove();
            }, 800);
        }
    });

    // 5. Animación de Aparición (Scroll)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0) scale(1)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.product-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(40px) scale(0.9)';
        card.style.transition = 'all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        observer.observe(card);
    });

    // 6. Alerta de Formulario Kawaii
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = contactForm.querySelector('input[type="text"]').value;
            alert(`¡Gracias ${name}! Tu mensaje ha volado en un unicornio hasta nosotros. ✨🌈`);
            contactForm.reset();
        });
    }

    // 7. EFECTO DE ESTRELLAS Y CARRITO PARA LOS BOTONES "AÑADIR CON AMOR" (.btn-buy)
    const botonesAñadir = document.querySelectorAll('.btn-buy');

    botonesAñadir.forEach(boton => {
        boton.addEventListener('click', (e) => {
            const numeroDeEstrellas = 8; 
            for (let i = 0; i < numeroDeEstrellas; i++) {
                crearEstrella(e.pageX, e.pageY);
            }
            
            // Obtener información del producto
            const card = boton.closest('.product-card');
            const nombre = card.querySelector('h3').textContent;
            const precio = card.querySelector('.price').textContent;
            const precioNumero = parseFloat(precio.replace('$', ''));
            
            // Agregar al carrito
            agregarAlCarrito(nombre, precioNumero);
            
            // Mostrar notificación toast
            mostrarToast('¡Peluche añadido con amor! 💖✨');
        });
    });
    
    // Inicializar carrito al cargar la página
    actualizarCarrito();
});

// Función global para fabricar cada estrella individual
function crearEstrella(x, y) {
    const estrella = document.createElement('span');
    estrella.className = 'estrella-magica';
    
    const tiposEstrellas = ['⭐', '✨', '🌟'];
    estrella.innerText = tiposEstrellas[Math.floor(Math.random() * tiposEstrellas.length)];
    
    estrella.style.left = `${x}px`;
    estrella.style.top = `${y}px`;
    
    const distancia = 40 + Math.random() * 60; 
    const angulo = Math.random() * Math.PI * 2;
    const movimientoX = Math.cos(angulo) * distancia;
    const movimientoY = Math.sin(angulo) * distancia;
    
    estrella.style.setProperty('--x', `${movimientoX}px`);
    estrella.style.setProperty('--y', `${movimientoY}px`);
    
    document.body.appendChild(estrella);
    
    setTimeout(() => {
        estrella.remove();
    }, 800);
}

// Función para mostrar notificación toast
function mostrarToast(mensaje) {
    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.innerHTML = `✨ ${mensaje}`;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 4000);
}

// Función para eliminar productos del carrito
function eliminarDelCarrito(index) {
    const carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    
    if (carrito[index]) {
        const nombreProducto = carrito[index].nombre;
        carrito.splice(index, 1);
        localStorage.setItem('carrito', JSON.stringify(carrito));
        actualizarCarrito();
        mostrarToast(`¡${nombreProducto} fue devuelto con amor! 💫`);
    }
}

// Función para agregar productos al carrito
function agregarAlCarrito(nombre, precio) {
    const carritoPanel = document.getElementById('carrito-panel');
    const carritoItems = document.getElementById('carrito-items');
    const carritoContador = document.getElementById('carrito-contador');
    const carritoTotal = document.getElementById('carrito-total');
    
    // Verificar si el producto ya existe en el carrito
    const carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    const productoExistente = carrito.find(p => p.nombre === nombre);
    
    if (productoExistente) {
        productoExistente.cantidad += 1;
    } else {
        carrito.push({ nombre, precio, cantidad: 1 });
    }
    
    // Guardar en localStorage
    localStorage.setItem('carrito', JSON.stringify(carrito));
    
    // Actualizar vista del carrito
    actualizarCarrito();
}

// Función para actualizar la vista del carrito
function actualizarCarrito() {
    const carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    const carritoItems = document.getElementById('carrito-items');
    const carritoContador = document.getElementById('carrito-contador');
    const carritoTotal = document.getElementById('carrito-total');
    
    // Actualizar contador
    const totalItems = carrito.reduce((sum, p) => sum + p.cantidad, 0);
    carritoContador.textContent = totalItems;
    
    // Limpiar items
    carritoItems.innerHTML = '';
    
    if (carrito.length === 0) {
        carritoItems.innerHTML = '<p class="carrito-vacio">¡Aún no hay peluches! Añade algunos con amor 💖</p>';
        carritoTotal.innerHTML = '';
    } else {
        carrito.forEach((producto, index) => {
            const item = document.createElement('div');
            item.className = 'carrito-item';
            item.innerHTML = `
                <span class="carrito-item-nombre">${producto.nombre}</span>
                <span class="carrito-item-precio">$${producto.precio.toFixed(2)}</span>
                <span class="carrito-item-cantidad">x${producto.cantidad}</span>
                <button class="carrito-item-eliminar" data-index="${index}">✕</button>
            `;
            carritoItems.appendChild(item);
            
            // Agregar evento de eliminar
            item.querySelector('.carrito-item-eliminar').addEventListener('click', () => {
                eliminarDelCarrito(index);
            });
        });
        
        // Calcular total
        const total = carrito.reduce((sum, p) => sum + (p.precio * p.cantidad), 0);
        carritoTotal.innerHTML = `Total: $${total.toFixed(2)} 💖`;
    }
}


