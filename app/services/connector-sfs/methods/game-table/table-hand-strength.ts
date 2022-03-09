import { HAND_STRENGTH_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

enum HAND_RANK {
  HighCard = 'High card',
  Pair = 'One pair',
  TwoPair = 'Two pair',
  ThreeOfAKind = 'Three of a kind',
  Straight = 'Straight',
  Flush = 'Flush',
  FullHouse = 'Full house',
  FourOfAKind = 'Four of a kind',
  StraightFlush = 'Straight flush',
  RoyalFlush = 'Royal flush',
}

function getHandRank(this: RoomHandler, handRank) {
  return HAND_RANK[handRank]
}

function getHandStrengthInfo(this: RoomHandler, response) {
  const result = { handStrength: null, timestamp: null }
  if (response.userBestHand?.handRank) {
    result.handStrength = getHandRank.call(this, response.userBestHand.handRank)
    result.timestamp = response.timestamp
  }
  return result
}

async function processHandStrengthInfo(this: RoomHandler, response) {
  const handStrengthInfo = getHandStrengthInfo.call(this, response)
  if (handStrengthInfo.handStrength) {
    this.fireAnimationEvent('table-player-hand-strength-show', handStrengthInfo)
    this.fireAnimationEvent('table-player-hand-strength-meter-update', handStrengthInfo)
  }
}

export default {
  responseHandlers: [
    {
      triggerAction: HAND_STRENGTH_REQUEST,
      processMethod: processHandStrengthInfo,
    },
  ],
}
