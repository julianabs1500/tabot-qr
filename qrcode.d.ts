import { createBot, createFlow, addKeyword, createProvider } from '@builderbot/bot'
import { BaileysProvider } from '@builderbot/provider-baileys'
import { MemoryDB } from '@builderbot/bot'

const flow = createFlow([
  addKeyword(['hola']).addAnswer('¡QR funcionando!')
])

const provider = createProvider(BaileysProvider, {
  printQRInTerminal: true,
})

createBot({
  flow,
  provider,
  database: new MemoryDB(),
})
