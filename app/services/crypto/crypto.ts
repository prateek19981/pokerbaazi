import { Logger } from '@utils'
import QuickCrypto, { install } from 'react-native-quick-crypto'

export const Crypto = {
  globalBufferOverride: install,

  decryptData (publicKey: string, data: string, options?: DecryptionOptions ) {
    const defaultOptions = {
      key: publicKey,
      padding: QuickCrypto?.constants?.RSA_PKCS1_PADDING
    }
    const decryptionOptions = options || defaultOptions
    let parsedData = ''
    try {
      const buffer = Buffer.from(data, 'base64')
      const decrypted = QuickCrypto?.publicDecrypt(decryptionOptions, buffer)
      parsedData = decrypted?.toString('utf8')
      return parsedData
    } catch (e) {
      Logger.log(`[DecryptionError] : ${e}`)
      return parsedData
    }
  }

}

interface DecryptionOptions{
  key: any
  encoding?: string
  format?: any
  padding?: any
  oaepHash?: any
  oaepLabel?: any
  passphrase?: string
}