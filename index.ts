import { createBot, createProvider, createFlow, addKeyword } from '@builderbot/bot'
import { MemoryDB } from '@builderbot/bot'
import { BaileysProvider } from '@builderbot/provider-baileys'

const flow = createFlow([
  addKeyword(['hola']).addAnswer('Hola 👋')
])

const provider = createProvider(BaileysProvider, {
  printQRInTerminal: true,
})

createBot({
  flow,
  provider,
  database: new MemoryDB(),
})
