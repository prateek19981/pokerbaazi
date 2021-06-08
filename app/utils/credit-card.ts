import cardType from 'credit-card-type'

const getCardType = (cardNo = '') => {
  const defaultType = { type: '' }
  const { type } = cardType((cardNo || '').substr(0, 4))[0] || defaultType
  return type ? type.toUpperCase() : ''
}

export const CreditCard = {
  getCardType
}
