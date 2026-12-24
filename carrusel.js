const tarjetas = document.querySelectorAll('.carrusel-tarjeta');
let actual = 1; // 1 = empieza en Ilustración

function mostrar(nueva) {
    const total = tarjetas.length;
    actual = (nueva + total) % total;

    tarjetas.forEach((tarjeta, i) => {
        tarjeta.classList.toggle('activa', i === actual);
        tarjeta.classList.toggle('izquierda', i === (actual - 1 + total) % total);
        tarjeta.classList.toggle('derecha', i === (actual + 1) % total);
        tarjeta.querySelector('a').tabIndex = i === actual ? 0 : -1;
    });
}

document.querySelector('.carrusel-flecha.anterior').addEventListener('click', () => mostrar(actual - 1));
document.querySelector('.carrusel-flecha.siguiente').addEventListener('click', () => mostrar(actual + 1));

tarjetas.forEach((tarjeta, i) => {
    tarjeta.addEventListener('click', (e) => {
        if (i !== actual) {
            e.preventDefault();
            mostrar(i);
        }
    });
});

mostrar(actual);




