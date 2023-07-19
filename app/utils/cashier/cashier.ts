import cardType from 'credit-card-type'
import * as CARDS from './assets'
import { PaymentMethodSections } from '@constants'

export const payOptionImageName = (name = '', method = '') => {
  name = (name || '').toLowerCase().replace(' ', '')
  if (method === PaymentMethodSections.UPI) {
    if ((name.includes('gpay') || name.includes('googlepay'))) return 'image_gpay'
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
    }
  }
  return null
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
    case 'VISA': return CARDS.VISA
    case 'MASTERCARD': return CARDS.MASTER
    case 'MASTER': return CARDS.MASTER
    case 'AMERICAN-EXPRESS': return CARDS.AMEX
    case 'AMEX': return CARDS.AMEX
    case 'DISCOVER': return CARDS.DISCOVER
    case 'JCB': return CARDS.JCB
    case 'MAESTRO': return CARDS.MAESTRO
    case 'RUPAY': return CARDS.RUPAY
    case 'DINERS': return CARDS.DINERS
    default: return CARDS.MAESTRO
  }
}
export function convertNumberToString(num: number) : string {
  if (num < 0 || num >= 10) return num.toString()
  const numberStringMap = {
    0: "zero",
    1: "one",
    2: "two",
    3: "three",
    4: "four",
    5: "five",
    6: "six",
    7: "seven",
    8: "eight",
    9: "nine"
  }
  return numberStringMap[num]
}
