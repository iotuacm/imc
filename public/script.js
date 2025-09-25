document.getElementById('imcForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const peso = parseFloat(document.getElementById('peso').value);
    const altura = parseFloat(document.getElementById('altura').value);
    
    // Validación básica
    if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
        mostrarError('Por favor ingrese valores válidos');
        return;
    }

    calcularIMC(peso, altura);
});

function calcularIMC(peso, altura) {
    fetch('/calcular-imc', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ peso, altura })
    })
    .then(response => response.json())
    .then(data => {
        if (data.error) {
            mostrarError(data.mensaje);
        } else {
            mostrarResultado(data);
        }
    })
    .catch(error => {
        console.error('Error:', error);
        mostrarError('Error al calcular el IMC');
    });
}

function mostrarResultado(data) {
    const resultadoDiv = document.getElementById('resultado');
    const resultadoAlert = document.getElementById('resultadoAlert');
    const resultadoTexto = document.getElementById('resultadoTexto');
    
    // Configurar alerta según la clasificación
    resultadoAlert.className = `alert alert-${data.color}`;
    resultadoTexto.textContent = data.mensaje;
    
    resultadoDiv.style.display = 'block';
    
    // Scroll suave al resultado
    resultadoDiv.scrollIntoView({ behavior: 'smooth' });
}

function mostrarError(mensaje) {
    const resultadoDiv = document.getElementById('resultado');
    const resultadoAlert = document.getElementById('resultadoAlert');
    const resultadoTexto = document.getElementById('resultadoTexto');
    
    resultadoAlert.className = 'alert alert-danger';
    resultadoTexto.textContent = mensaje;
    resultadoDiv.style.display = 'block';
}