import cardType from 'credit-card-type'
import { PaymentMethodSections } from '@constants'
import { RNShare } from './index'
import * as FileSystem from 'expo-file-system'
import { Device } from '@baazi-games/rn-utils-device'
import { SVGS } from '@assets'
import { Logger } from '@utils'

export const payOptionImageName = (name = '', method = '', isDark = false) => {
  name = (name || '').toLowerCase().replace(' ', '')
  if (method === PaymentMethodSections.UPI) {
    if (name.includes('gpay') || name.includes('googlepay')) return 'image_gpay'
    else if (name.includes('phonepe')) return 'image_phonepe'
    else if (name.includes('paytm')) return 'image_paytm'
    return null
  }
  if (name.includes('axis')) return 'image_axis'
  else if (name.includes('icici')) return 'image_icici'
  else if (name.includes('kotak')) return 'image_kotak'
  else if (name.includes('sbi') || name.includes('state bank of india')) return 'image_sbi'
  else if (name.includes('yes')) return 'image_yes'
  else if (name.includes('amazon')) return 'image_pay_amazon'
  else if (name.includes('bhim')) return 'image_pay_bhim'
  else if (name.includes('airtel')) return 'image_pay_airtel'
  else if (name.includes('freecharge')) return 'image_pay_freecharge'
  else if (name.includes('mobikwik')) return 'image_mobikwik'
  else if (name.includes('gpay') || name.includes('googlepay')) return 'image_pay_gpay'
  else if (name.includes('jio')) return 'image_pay_jio'
  else if (name.includes('ola')) return 'image_pay_ola'
  else if (name.includes('payzapp')) return 'image_pay_payzapp'
  else if (name.includes('phonepe')) return 'image_pay_phonepe'
  else if (name.includes('yespay')) return 'image_pay_yespay'
  else if (name.includes('whatsapp')) return 'image_pay_whatsapp'
  else if (name.includes('paytm')) return 'image_pay_paytm'
  else if (name.includes('federal')) return 'image_pay_federal'
  else if (name.includes('indusind')) return 'image_indusind'
  else if (name.includes('indian')) return 'image_indian'
  else if (name.includes('cred')) return 'image_pay_cred'
  else if (name.includes('imobile')) return 'image_pay_imobile'
  else {
    if (method === PaymentMethodSections.WALLET) {
      return 'image_pay_generic_wallet'
    } else if (method === PaymentMethodSections.UPI) {
      return 'image_pay_generic_upi'
    } else {
      return isDark ? 'image_generic_bank_dark' : 'image_generic_bank'
    }
  }
}
export const payOptionImageNameUpiList = (name = '') => {
  name = (name || '').toLowerCase().replace(' ', '')
  if (name.includes('axis')) return 'image_axis'
  else if (name.includes('icici')) return 'image_icici'
  else if (name.includes('kotak')) return 'image_kotak'
  else if (name.includes('sbi') || name.includes('state bank of india')) return 'image_sbi'
  else if (name.includes('yes')) return 'image_yes'
  else if (name.includes('amazon')) return 'image_pay_amazon'
  else if (name.includes('bhim')) return 'image_pay_bhim'
  else if (name.includes('airtel')) return 'image_pay_airtel'
  else if (name.includes('freecharge')) return 'image_pay_freecharge'
  else if (name.includes('mobikwik')) return 'image_mobikwik'
  else if (name.includes('gpay') || name.includes('googlepay')) return 'image_pay_gpay'
  else if (name.includes('jio')) return 'image_pay_jio'
  else if (name.includes('ola')) return 'image_pay_ola'
  else if (name.includes('payzapp')) return 'image_pay_payzapp'
  else if (name.includes('phonepe')) return 'image_pay_phonepe'
  else if (name.includes('yespay')) return 'image_pay_yespay'
  else if (name.includes('whatsapp')) return 'image_pay_whatsapp'
  else if (name.includes('paytm')) return 'image_pay_paytm'
  else if (name.includes('federal')) return 'image_pay_federal'
  else if (name.includes('indusind')) return 'image_indusind'
  else if (name.includes('indian')) return 'image_indian'
  else if (name.includes('cred')) return 'image_pay_cred'
  else if (name.includes('imobile')) return 'image_pay_imobile'
  else {
    return 'image_pay_generic_upi'
  }
}

export const getCardType = (cardNo = '') => {
  const defaultType = { type: '' }
  const { type } = cardType((cardNo || '').substr(0, 4))[0] || defaultType
  return type ? type.toUpperCase() : ''
}

export const CARD_TYPE_REGEX = /VISA|MASTERCARD|MASTER|AMERICAN-EXPRESS|AMEX|DISCOVER|JCB|MAESTRO|RUPAY|DINERS/
export const getCardTypeFormLogo = (logoUrl = '') => {
  const result = CARD_TYPE_REGEX.exec(logoUrl)
  return result?.[0] || ''
}
export const getCardImage = (type) => {
  switch (type) {
    case 'VISA':
      return SVGS.VISA
    case 'MASTERCARD':
      return SVGS.MASTER
    case 'MASTER':
      return SVGS.MASTER
    case 'AMERICAN-EXPRESS':
      return SVGS.AMEX
    case 'AMEX':
      return SVGS.AMEX
    case 'DISCOVER':
      return SVGS.DISCOVER
    case 'JCB':
      return SVGS.JCB
    case 'MAESTRO':
      return SVGS.MAESTRO
    case 'RUPAY':
      return SVGS.RUPAY
    case 'DINERS':
    case 'DINERS-CLUB':
      return SVGS.DINERS
    default:
      return SVGS.MAESTRO
  }
}
export const convertNumberToString = (num: number): string => {
  if (num < 0 || num >= 10) return num.toString()
  const numberStringMap = {
    0: 'zero',
    1: 'one',
    2: 'two',
    3: 'three',
    4: 'four',
    5: 'five',
    6: 'six',
    7: 'seven',
    8: 'eight',
    9: 'nine'
  }
  return numberStringMap[num]
}

const getFileNameFromUrl = (url = '') => {
  // Split the URL on the '/' character.
  const splitUrl = url.split('/')

  // The last part of the split URL will be the file name.
  const fileName = splitUrl[splitUrl.length - 1]

  // Return the file name.
  return fileName.split('?')[0]
}

const getFilePath = (fileName: string, toCache?: boolean) => {
  const basePath = toCache ? FileSystem.cacheDirectory : FileSystem.documentDirectory
  return `${basePath}${fileName}`
}

const downloadInvoice = async (fromUrl: string, toFile: string, progressCallback?: FunctionType) => {
  const callback = (downloadProgress) => {
    if (progressCallback) {
      progressCallback({ bytesWritten: downloadProgress.totalBytesWritten, contentLength: downloadProgress.totalBytesExpectedToWrite })
    }
  }

  const downloadResumable = FileSystem.createDownloadResumable(
    fromUrl,
    toFile,
    { sessionType: FileSystem.FileSystemSessionType.BACKGROUND },
    callback
  )

  try {
    const { uri } = await downloadResumable.downloadAsync()
    return { uri, toFile } // Return the URI of the downloaded file
  } catch (error) {
    Logger.error('Invoice download error -', error)
  }
  return null
}

const saveFile = async (filePath: string) => {
  const regex = /(?:\.([^.]+))?$/
  const fileType = regex.exec(filePath)[1]
  const options = {
    message: 'Save',
    title: 'Invoice',
    url: filePath,
    type: fileType,
    saveToFiles: true
  }
  await RNShare.open(options)
}

const openDownloadedFile = async (filePath) => {
  try {
    await RNShare.open({
      url: `file://${filePath}`,
      type: 'application/*',
      title: 'Open with',
      saveToFiles: true
    })
  } catch (error) {
    console.error('Error opening Downloads directory:', error)
  }
}

export const downloadFile = async (url: string, progressCallback: FunctionType = () => {}) => {
  const toFile = getFilePath(getFileNameFromUrl(url), Device.isIOS)
  const downloadedResponse = await downloadInvoice(url, toFile, progressCallback)

  if (downloadedResponse?.uri) {
    // Check if a valid URI was returned
    if (Device.isAndroid) {
      openDownloadedFile(toFile)
      return true
    } else {
      try {
        await saveFile(downloadedResponse.uri)
        await FileSystem.deleteAsync(downloadedResponse.uri) // Delete without wrapping in an object
        return true
      } catch (error) {
        if (error?.name === 'AbortError') {
          Logger.error('Error in downloading file - ', error)
          return false // Handle cancellation error
        }
      }
      return false
    }
  } else {
    return false // Handle the case where download response is not successful
  }
}

export const getDifferenceInDays = (toDate: string, fromDate = ''): number => {
  if (!toDate) return 0
  let differenceInMilliseconds
  if (fromDate) differenceInMilliseconds = new Date(toDate).getTime() - new Date(fromDate).getTime()
  else differenceInMilliseconds = new Date(toDate).getTime() - Date.now()
  const differenceInDays = differenceInMilliseconds / (1000 * 60 * 60 * 24)
  return differenceInDays
}