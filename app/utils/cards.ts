import { CARD_SUITS } from '@constants'

export const getCardRank = (rank: number) => {
  if (rank >= 2 && rank <= 10) return rank
  else if (rank === 11) return 'J'
  else if (rank === 12) return 'Q'
  else if (rank === 13) return 'K'
  else if (rank === 14) return 'A'

  return null
}

const getCardSuit = (suit: string) => {
  if (suit === CARD_SUITS.HEART) return 'H'
  else if (suit === CARD_SUITS.SPADE) return 'S'
  else if (suit === CARD_SUITS.CLUB) return 'C'
  else if (suit === CARD_SUITS.DIAMOND) return 'D'
  return null
}

export const getFormattedCards = (cards: string[]) => {
  const result = []

  if (cards?.length) {
    cards.forEach(card => {
      if (!card || card === 'card_back') {
        result.push('CB')
      } else {
        const [suit, rank] = card.split('_')
        result.push(`${getCardRank(Number(rank))}${getCardSuit(suit)}`)
      }
    })
  }
  return result
}

export const getFormattedCard = (card: string) => {
  if (!card || card === 'card_back') {
    return 'CB'
  } else {
    const [suit, rank] = card
    return `${getCardSuit(suit)}${getCardRank(Number(rank))}`
  }
}
