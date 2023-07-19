import { Device, Logger, setAvatarImages } from '../../utils'
import { isEmpty } from 'lodash'
import { GAME_ID } from '../../constants'
import { Card, Config } from '../../typings'

export function formatCard(card: string): Card {
  const result = { suit: '', value: '' }
  if (card.length >= 2) {
    const rank = card.substring(0, card.length - 1)
    const suit = card.charAt(card.length - 1)

    switch (suit) {
      case 'H':
        result.suit = 'HEARTS'
        break
      case 'C':
        result.suit = 'CLUBS'
        break
      case 'D':
        result.suit = 'DIAMONDS'
        break
      case 'S':
        result.suit = 'SPADES'
        break
    }

    switch (rank) {
      case '2':
        result.value = 'TWO'
        break
      case '3':
        result.value = 'THREE'
        break
      case '4':
        result.value = 'FOUR'
        break
      case '5':
        result.value = 'FIVE'
        break
      case '6':
        result.value = 'SIX'
        break
      case '7':
        result.value = 'SEVEN'
        break
      case '8':
        result.value = 'EIGHT'
        break
      case '9':
        result.value = 'NINE'
        break
      case '10':
        result.value = 'TEN'
        break
      case 'J':
        result.value = 'JACK'
        break
      case 'Q':
        result.value = 'QUEEN'
        break
      case 'K':
        result.value = 'KING'
        break
      case 'A':
        result.value = 'ACE'
        break
    }
  }
  return result
}

export function formatAction(action: string): string {
  switch (action) {
    case 'CALL':
      return 'Call'
    case 'RAISE':
    case 'RAISED':
      return 'Raise'
    case 'CHECK':
    case 'AUTOCHECK':
      return 'Check'
    case 'FOLD':
    case 'AUTOFOLD':
      return 'Fold'
    case 'ALLIN':
      return 'AllIn'
    case 'STRADDLE':
      return 'Straddle'
    case 'INUSE':
      return 'Inuse'
    case 'POSTBB':
      return 'PostBB'
    default:
      return action
  }
}

export function getRITCards(cards: string[], communityCards: string[]) {
  const ritCards: any[] = []

  cards.forEach((c: string) => {
    // filter out rit cards if already present in community cards
    if (!communityCards.find((p) => p === c)) {
      ritCards.push(formatCard(c))
    }
  })

  if (ritCards.length > 0) {
    const tableCards: any = {}

    // place flop, turn, river in order in tableCards to avoid order issue
    if (ritCards.length === 5) {
      tableCards['FLOP'] = ritCards.slice(0, 3)
    }
    if (ritCards.length >= 2) {
      tableCards['TURN'] = [ritCards[ritCards.length - 2]]
    }
    if (ritCards.length > 0) {
      tableCards['RIVER'] = [ritCards[ritCards.length - 1]]
    }

    return tableCards
  }
  return {}
}

export function getGameId(numberOfHoleCards: number) {
  switch (numberOfHoleCards) {
    case 3:
      return GAME_ID.SUPER_HOLD_EM
    case 4:
      return GAME_ID.PLO_4
    case 5:
      return GAME_ID.PLO_5
    case 6:
      return GAME_ID.PLO_6
    default:
      return GAME_ID.HOLD_EM
  }
}

export function validateHandHistory(handHistory: any) {
  if (
    isEmpty(handHistory) ||
    !Array.isArray(handHistory.events) ||
    handHistory.events.length === 0 ||
    !handHistory.handId ||
    !handHistory.roundStartIndex ||
    !handHistory.roomProperty ||
    !handHistory.userSeats
  ) {
    return false
  }

  return true
}

export function setConfig(config: Config) {
  if (config.Device) {
    Device.setDevice(config.Device)
  }

  if (config.Logger) {
    Logger.setLogger(config.Logger)
  }

  if (config.AvatarImages) {
    setAvatarImages(config.AvatarImages)
  }
}
