// Alternar lectura y escritura en bucle destruye los 60 fps (jank) 
for (let i = 0; i < parrafos.length; i++) {
    // Lee geometría (fuerza Reflow síncrono)
    const ancho = caja.offsetWidth;

    // Escribe estilo (invalida el Layout)
    parrafos[i].style.width = `${ancho}px`;
}