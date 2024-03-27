import { getImageSource } from './image.utils'

export const AllDecks = ['classic'] as const
export type DeckType = typeof AllDecks[number]
export const AllCards = ['folded', 'CB', '2C', '3C', '4C', '5C', '6C', '7C', '8C', '9C', 'TC', '10C', 'AC', 'JC', 'KC', 'QC', '2D', '3D', '4D', '5D', '6D', '7D', '8D', '9D', 'TD', '10D', 'AD', 'JD', 'KD', 'QD', '2H', '3H', '4H', '5H', '6H', '7H', '8H', '9H', 'TH', '10H', 'AH', 'JH', 'KH', 'QH', '2S', '3S', '4S', '5S', '6S', '7S', '8S', '9S', 'TS', '10S', 'AS', 'JS', 'KS', 'QS'] as const
export type CardType = typeof AllCards[number]

export const AllCardFans = [2, 3, 4, 5, 6] as const
export type CardFanType = typeof AllCardFans[number]

const getClassicCardImageResource = (cardType: CardType) => {
  switch (cardType) {
    case 'folded':
    case 'CB': return getImageSource(require('./assets/back-1.webp'))
    case '2C': return getImageSource(require('./assets/deck/2C.webp'))
    case '3C': return getImageSource(require('./assets/deck/3C.webp'))
    case '4C': return getImageSource(require('./assets/deck/4C.webp'))
    case '5C': return getImageSource(require('./assets/deck/5C.webp'))
    case '6C': return getImageSource(require('./assets/deck/6C.webp'))
    case '7C': return getImageSource(require('./assets/deck/7C.webp'))
    case '8C': return getImageSource(require('./assets/deck/8C.webp'))
    case '9C': return getImageSource(require('./assets/deck/9C.webp'))
    case '10C':
    case 'TC': return getImageSource(require('./assets/deck/10C.webp'))
    case 'AC': return getImageSource(require('./assets/deck/AC.webp'))
    case 'JC': return getImageSource(require('./assets/deck/JC.webp'))
    case 'KC': return getImageSource(require('./assets/deck/KC.webp'))
    case 'QC': return getImageSource(require('./assets/deck/QC.webp'))

    case '2D': return getImageSource(require('./assets/deck/2D.webp'))
    case '3D': return getImageSource(require('./assets/deck/3D.webp'))
    case '4D': return getImageSource(require('./assets/deck/4D.webp'))
    case '5D': return getImageSource(require('./assets/deck/5D.webp'))
    case '6D': return getImageSource(require('./assets/deck/6D.webp'))
    case '7D': return getImageSource(require('./assets/deck/7D.webp'))
    case '8D': return getImageSource(require('./assets/deck/8D.webp'))
    case '9D': return getImageSource(require('./assets/deck/9D.webp'))
    case '10D':
    case 'TD': return getImageSource(require('./assets/deck/10D.webp'))
    case 'AD': return getImageSource(require('./assets/deck/AD.webp'))
    case 'JD': return getImageSource(require('./assets/deck/JD.webp'))
    case 'KD': return getImageSource(require('./assets/deck/KD.webp'))
    case 'QD': return getImageSource(require('./assets/deck/QD.webp'))

    case '2H': return getImageSource(require('./assets/deck/2H.webp'))
    case '3H': return getImageSource(require('./assets/deck/3H.webp'))
    case '4H': return getImageSource(require('./assets/deck/4H.webp'))
    case '5H': return getImageSource(require('./assets/deck/5H.webp'))
    case '6H': return getImageSource(require('./assets/deck/6H.webp'))
    case '7H': return getImageSource(require('./assets/deck/7H.webp'))
    case '8H': return getImageSource(require('./assets/deck/8H.webp'))
    case '9H': return getImageSource(require('./assets/deck/9H.webp'))
    case '10H':
    case 'TH': return getImageSource(require('./assets/deck/10H.webp'))
    case 'AH': return getImageSource(require('./assets/deck/AH.webp'))
    case 'JH': return getImageSource(require('./assets/deck/JH.webp'))
    case 'KH': return getImageSource(require('./assets/deck/KH.webp'))
    case 'QH': return getImageSource(require('./assets/deck/QH.webp'))

    case '2S': return getImageSource(require('./assets/deck/2S.webp'))
    case '3S': return getImageSource(require('./assets/deck/3S.webp'))
    case '4S': return getImageSource(require('./assets/deck/4S.webp'))
    case '5S': return getImageSource(require('./assets/deck/5S.webp'))
    case '6S': return getImageSource(require('./assets/deck/6S.webp'))
    case '7S': return getImageSource(require('./assets/deck/7S.webp'))
    case '8S': return getImageSource(require('./assets/deck/8S.webp'))
    case '9S': return getImageSource(require('./assets/deck/9S.webp'))
    case '10S':
    case 'TS': return getImageSource(require('./assets/deck/10S.webp'))
    case 'AS': return getImageSource(require('./assets/deck/AS.webp'))
    case 'JS': return getImageSource(require('./assets/deck/JS.webp'))
    case 'KS': return getImageSource(require('./assets/deck/KS.webp'))
    case 'QS': return getImageSource(require('./assets/deck/QS.webp'))
    default: return null
  }
}

const getCardImageResource = (deckType: DeckType, cardType: CardType) => {
  switch (deckType) {
    case 'classic':
      return getClassicCardImageResource(cardType)
    default:
      return null
  }
}

const CardsMap = {}

export const getPokerDeckCardImage = (deckType: DeckType = 'classic', cardType: CardType = 'CB') => {
  if (!CardsMap[`deckType-${deckType}-cardType-${cardType}`]) {
    CardsMap[`deckType-${deckType}-cardType-${cardType}`] = getCardImageResource(deckType, cardType)
  }
  return CardsMap[`deckType-${deckType}-cardType-${cardType}`]
}

const getClassicCardFanImageResource = (cardFanType: CardFanType) => {
  switch (cardFanType) {
    case 2: return getImageSource(require('./assets/fan/fan-2.webp'))
    case 3: return getImageSource(require('./assets/fan/fan-3.webp'))
    case 4: return getImageSource(require('./assets/fan/fan-4.webp'))
    case 5: return getImageSource(require('./assets/fan/fan-5.webp'))
    case 6: return getImageSource(require('./assets/fan/fan-6.webp'))
    default: return null
  }
}

const getCardFanImageResource = (deckType: DeckType, cardFanType: CardFanType) => {
  switch (deckType) {
    case 'classic':
      return getClassicCardFanImageResource(cardFanType)
    default:
      return null
  }
}

const CardFansMap = {}

export const getPokerDeckCardFanImage = (deckType: DeckType = 'classic', cardFanType: CardFanType = 2) => {
  if (!CardFansMap[`deckType-${deckType}-cardFanType-${cardFanType}`]) {
    CardFansMap[`deckType-${deckType}-cardFanType-${cardFanType}`] = getCardFanImageResource(deckType, cardFanType)
  }
  return CardFansMap[`deckType-${deckType}-cardFanType-${cardFanType}`]
}
