import express from 'express'
import QRCode from 'qrcode'
import { BaileysProvider } from '@builderbot/provider-baileys'

const app = express()
const PORT = 3000

const main = async () => {
  // Configuramos BaileysProvider
  const provider = new BaileysProvider({
    name: 'tabot-qr-test',  // carpeta de sesión
    printQRInTerminal: false // desactivamos QR en terminal
  })

  let qrCodeDataUrl = '' // Aquí guardaremos el QR en base64

  // Evento connection.update
  provider.on('connection.update', async (update) => {
    console.log('🛈 connection.update', update) // Para ver los estados

    if (update.qr) {
      qrCodeDataUrl = await QRCode.toDataURL(update.qr)
      console.log('🔗 QR actualizado')
    }

    if (update.connection === 'open') {
      console.log('✅ Bot conectado a WhatsApp!')
    }

    if (update.connection === 'close') {
      console.log('❌ Conexión cerrada. Borra la carpeta de sesión para reintentar.')
    }
  })

  console.log('📡 Inicializando proveedor...')

  // Servir HTML con el QR
  app.get('/', (req, res) => {
    if (!qrCodeDataUrl) {
      return res.send('<h2>QR aún no generado, espera unos segundosss...</h2>')
    }
    res.send(`
      <h2>Escanea este QR con WhatsApp</h2>
      <img src="${qrCodeDataUrl}" />
    `)
  })

  app.listen(PORT, () => {
    console.log(`🌐 Abre http://localhost:${PORT} para ver el QR`)
  })

  // Mantener ejecución
  await new Promise(() => {})
}

main()
