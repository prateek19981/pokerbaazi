import { Logger } from '@baazi-games/rn-services-logger'
import { RoomHandler } from '../../connector'
import { TABLE_EVENT } from '../sfs-connector-methods'

function processEvChopOptions(this: RoomHandler, response) {
  try {
    const evChopStatus = {
      showOption: false,
      potAmount: null,
      payOut: null,
      payOutWithoutRake: null,
      displayTime: null
    }
    evChopStatus.showOption = response.showOption
    evChopStatus.potAmount = response?.potAmount
    evChopStatus.payOut = response?.payOut
    evChopStatus.payOutWithoutRake = response?.payOutWithoutRake
    evChopStatus.displayTime = response?.displayTime
    if (evChopStatus.showOption) {
      this.fireAnimationEvent('table-player-ev-chop-action-show', evChopStatus)
    } else {
      this.fireAnimationEvent('table-player-ev-chop-action-hide', evChopStatus)
    }
  } catch (err) {
    Logger.error('EV Chop action error', err)
  }
}

function registerEvChopAction(this: RoomHandler, optedForEVChop) {
  const params = { optedForEVChop }
  this.sendExtensionRequest(TABLE_EVENT.EV_CHOP_ACTION, params, this.room)
  this.fireAnimationEvent('table-player-ev-chop-action-hide', optedForEVChop)
}

export default {
  requestMethod: registerEvChopAction,
  responseHandlers: [{
    triggerAction: TABLE_EVENT.EV_CHOP_ACTION,
    processMethod: processEvChopOptions,
  }],
}
