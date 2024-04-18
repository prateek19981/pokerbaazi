import { CardType } from '@assets'

export const getGameTypeBanner = (gametype: string) => {
  switch (gametype) {
    case 'Cash':
      return 'image_bad_beat_cash'
    case 'Tournament':
      return 'image_bad_beat_tournament'
    case 'All-In or Fold':
      return 'image_bad_beat_aof'
    case 'Practice Game':
      return 'image_bad_beat_practice'
    case 'Freeroll':
      return 'image_bad_beat_freeroll'
    case 'Fast':
      return 'image_bad_beat_switch'
    case 'Sit and go':
      return 'image_bad_beat_sng'
    default:
      return ''
  }
}

export const getAllInTypeIcon = (type = 'PREFLOP') => {
  switch (type) {
    case 'PREFLOP':
      return 'image_bad_beat_allin_pre_flop'
    case 'TURN':
      return 'image_bad_beat_allin_turn'
    case 'FLOP':
    default:
      return 'image_bad_beat_allin-flop'
  }
}

export const getHandRankIcon = (rank: string) => {
  switch (rank) {
    case "PAIR":
      return 'image_bad_beat_pair'
    case 'TWO_PAIR':
      return 'image_bad_beat_two_pair'
    case 'THREE_OF_A_KIND':
      return 'image_bad_beat_3_kind'
    case 'STRAIGHT':
      return 'image_bad_beat_straight'
    case "FLUSH":
      return 'image_bad_beat_flush'
    case "FULL_HOUSE":
      return 'image_bad_beat_full_house'
    case "FOUR_OF_A_KIND":
      return 'image_bad_beat_4_kind'
    case 'STRAIGHT_FLUSH':
      return 'image_bad_beat_straight_flush'
    case 'ROYAL_FLUSH':
      return 'image_bad_beat_royal_flush'
    case 'HIGH_CARD':
      return 'image_bad_beat_high_card'
    default:
      return ''
  }
}

export const getCardType = (card: { cardSuit: string; cardValue: any }): CardType => {
  const suit = card?.cardSuit?.charAt(0)?.toLocaleLowerCase()
  let val = card?.cardValue

  if (val === 11) {
    val = 'j'
  } else if (val === 12) {
    val = 'q'
  } else if (val === 13) {
    val = 'k'
  } else if (val === 14) {
    val = 'a'
  }
  return `${val}${suit}`.toUpperCase() as CardType
}

export const getRunMeterData = (runMeterScore: number, runMeterStates: any, defaultRunMeterState: any) => {
  const score = runMeterScore
  let runMeterData = defaultRunMeterState
  Object.keys(runMeterStates).some((state) => {
    const range = state.split('-')
    if (score >= +range[0] && score <= +range[1]) {
      runMeterData = runMeterStates[state]
      return true
    }
    return false
  })

  return runMeterData
}

export const handWinner = (isUserBadBeats, selectedBadBeatType, playerAUsername, badBeatGivenBy, profitLoss): boolean => {
  if (isUserBadBeats) {
    return selectedBadBeatType === 'given'
  } else {
    if (badBeatGivenBy && playerAUsername) {
      return badBeatGivenBy === playerAUsername
    } else {
      return profitLoss > 0
    }
  }
}
