const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.send(`
        <div style="font-family: Arial; text-align: center; margin-top: 50px;">
            <h1 style="color: #8b5cf6;">🚀 ¡NexusCore PaaS funciona perfectamente!</h1>
            <p>Tu sistema se desplegó automáticamente desde GitHub.</p>
            <p>Está corriendo en el puerto: <strong>${PORT}</strong></p>
        </div>
    `);
});

app.listen(PORT, () => {
    console.log(`✅ Servidor corriendo exitosamente en http://localhost:${PORT}`);
});
