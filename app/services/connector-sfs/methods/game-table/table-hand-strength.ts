import { HAND_STRENGTH_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

function getHandRank(this:RoomHandler, handInfo) {
  return handInfo.split(':')[0]
}

function getHandStrengthInfo(this:RoomHandler, response) {
  const result = { handStrength: null, timestamp: null }
  if (response.userBestHand?.handInfo) {
    result.handStrength = getHandRank.call(this, response.userBestHand.handInfo)
    result.timestamp = response.timestamp
  }
  return result
}

async function processHandStrengthInfo(this:RoomHandler, response) {
  const handStrengthInfo = getHandStrengthInfo.call(this, response)
  if (handStrengthInfo.handStrength) {
    this.fireAnimationEvent('table-player-hand-strength-show', handStrengthInfo)
    this.fireAnimationEvent('table-player-hand-strength-meter-update', handStrengthInfo)
  }
}

export default {
  responseHandlers: [{
    triggerAction: HAND_STRENGTH_REQUEST,
    processMethod: processHandStrengthInfo
  }]
}
