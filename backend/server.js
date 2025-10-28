// server.js
// Backend en Node.js - Servidor para carga de archivos con conexión SFTP

const express = require('express');
const multer = require('multer');
const SftpClient = require('ssh2-sftp-client');
const cors = require('cors');
const app = express();
const upload = multer({ dest: 'uploads/' });
const sftp = new SftpClient();

app.use(cors());
app.use(express.json());

// Ruta de prueba
app.get('/', (req, res) => {
  res.send('Servidor backend activo - Cloud File Manager');
});

// Ruta para subir archivos
app.post('/upload', upload.single('file'), async (req, res) => {
  try {
    await sftp.connect({
      host: 'sftp',
      port: 22,
      username: 'user',
      password: '12345'
    });
    await sftp.put(req.file.path, `/home/user/files/${req.file.originalname}`);
    await sftp.end();
    res.send('Archivo subido exitosamente al servidor SFTP');
  } catch (err) {
    console.error(err);
    res.status(500).send('Error al subir archivo: ' + err.message);
  }
});

app.listen(3000, () => console.log('Servidor backend ejecutándose en el puerto 3000'));
