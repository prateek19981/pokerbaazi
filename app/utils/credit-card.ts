import cardType from 'credit-card-type'

const getCardType = (cardNo = '') => {
  const defaultType = { type: '' }
  return cardType((cardNo || '').substr(0, 4))[0] || defaultType
}

export const CreditCard = {
  getCardType
}
