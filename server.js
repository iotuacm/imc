const express = require('express');
const path = require('path');
const app = express();
const PORT = 8080;

// Middleware para servir archivos estáticos
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Ruta principal
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Ruta API para calcular IMC
app.post('/calcular-imc', (req, res) => {
    const { peso, altura } = req.body;
    
    // Validar datos
    if (!peso || !altura || peso <= 0 || altura <= 0) {
        return res.json({ 
            error: true, 
            mensaje: 'Por favor ingrese valores válidos para peso y altura' 
        });
    }

    // Convertir altura de cm a metros (si viene en cm)
    let alturaMetros = altura;
    if (altura > 3) { // Si la altura es mayor a 3 metros, asumimos que viene en cm
        alturaMetros = altura / 100;
    }

    // Calcular IMC
    const imc = peso / (alturaMetros * alturaMetros);
    
    // Clasificar el IMC
    let clasificacion = '';
    let color = '';
    
    if (imc < 18.5) {
        clasificacion = 'Bajo peso';
        color = 'warning';
    } else if (imc >= 18.5 && imc < 25) {
        clasificacion = 'Peso normal';
        color = 'success';
    } else if (imc >= 25 && imc < 30) {
        clasificacion = 'Sobrepeso';
        color = 'warning';
    } else {
        clasificacion = 'Obesidad';
        color = 'danger';
    }

    res.json({
        error: false,
        imc: imc.toFixed(2),
        clasificacion: clasificacion,
        color: color,
        mensaje: `Tu IMC es ${imc.toFixed(2)} - ${clasificacion}`
    });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});