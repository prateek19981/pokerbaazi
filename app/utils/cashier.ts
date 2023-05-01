import cardType from 'credit-card-type'
import { PaymentMethodSections } from '@constants'

export const getCardType = (cardNo = '') => {
  const defaultType = { type: '' }
  const { type } = cardType((cardNo || '').substr(0, 4))[0] || defaultType
  return type ? type.toUpperCase() : ''
}

export const payOptionImageName = (name = '', method = '') => {
  name = (name || '').toLowerCase()
  if (name.includes('axis')) return 'image_axis'
  else if (name.includes('icici')) return 'image_icici'
  else if (name.includes('kotak')) return 'image_kotak'
  else if (name.includes('sbi')) return 'image_sbi'
  else if (name.includes('yes')) return 'image_yes'
  else if (name.includes('amazon')) return 'image_pay_amazon'
  else if (name.includes('bhim')) return 'image_pay_bhim'
  else if (name.includes('airtel')) return 'image_pay_airtel'
  else if (name.includes('freecharge')) return 'image_pay_freecharge'
  else if ((name.includes('gpay') || name.includes('googlepay')) && (method === PaymentMethodSections.UPI)) return 'image_gpay'
  else if (name.includes('gpay') || name.includes('googlepay')) return 'image_pay_gpay'
  else if (name.includes('jio')) return 'image_pay_jio'
  else if (name.includes('ola')) return 'image_pay_ola'
  else if (name.includes('payzapp')) return 'image_pay_payzapp'
  else if (name.includes('phonepe') && (method === PaymentMethodSections.UPI)) return 'image_phonepe'
  else if (name.includes('phonepe')) return 'image_pay_phonepe'
  else if (name.includes('yespay')) return 'image_pay_yespay'
  else if (name.includes('whatsapp')) return 'image_pay_whatsapp'
  else if (name.includes('paytm') && (method === PaymentMethodSections.UPI)) return 'image_paytm'
  else if (name.includes('paytm')) return 'image_pay_paytm'
  else if (name.includes('federal')) return 'image_pay_federal'
  else if (name.includes('indusind')) return 'image_indusind'
  else if (name.includes('cred')) return 'image_pay_cred'
  else if (name.includes('imobile')) return 'image_pay_imobile'
  else {
    if (method === 'wallet') {
      return 'image_pay_generic_wallet'
    } else {
      return 'image_pay_generic_upi'
    }
  }
}
