document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const nombre = document.getElementById('nombre').value;
    const email = document.getElementById('email').value;
    
    Swal.fire({
        icon: 'success',
        title: '¡Mensaje Enviado!',
        text: `Gracias ${nombre}, te responderé pronto a ${email}`,
        confirmButtonColor: '#0d6efd'
    });
    
    this.reset();
});

function descargarCV() {
    Swal.fire({
        title: '¿Descargar CV?',
        icon: 'question',
        showCancelButton: true,
        confirmButtonColor: '#0d6efd',
        cancelButtonColor: '#6c757d',
        confirmButtonText: 'Sí, descargar',
        cancelButtonText: 'Cancelar'
    }).then((result) => {
        if (result.isConfirmed) {
            Swal.fire({
                icon: 'success',
                title: '¡Descargando!',
                timer: 1500,
                showConfirmButton: false
            });
        }
    });
}

document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});