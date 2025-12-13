import makeWASocket, { useMultiFileAuthState } from '@whiskeysockets/baileys'
import qrcode from 'qrcode-terminal'

export const createQRProvider = async () => {
  const { state, saveCreds } = await useMultiFileAuthState('auth')

  const sock = makeWASocket({
    auth: state,
    printQRInTerminal: true
  })

  sock.ev.on('connection.update', ({ qr }) => {
    if (qr) {
      qrcode.generate(qr, { small: true })
      console.log('📱 Escanea el QR para conectar WhatsApp')
    }
  })

  sock.ev.on('creds.update', saveCreds)

  return sock
}
