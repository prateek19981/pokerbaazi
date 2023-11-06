import { TABLE_EVENT } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'
import { ACTION_ID } from '../../constants'
import { sfsLoginDetails } from '../../sfs-login-details'

async function advancePlayerActionRequest(this: RoomHandler, actionType) {
  const params = { actionType }
  this.sendExtensionRequest(TABLE_EVENT.ADVANCE_PLAYER_ACTION, params, this.room)
}

function getCurrentUserSeatId(this:RoomHandler) {
  const user = this.userList.find(_user => _user.username === sfsLoginDetails.username)
  return user?.seatId ?? -1
}

function getAdvanceTurnInfo(this: RoomHandler, response: any) {
  const seatId = getCurrentUserSeatId.call(this)
  // const roundMaxBet = this.parseFloat(response.roundMaxBet) // To be changed
  const advanceBet = this.parseFloat(response.userTurnOptions[ACTION_ID["Call"]])
  const userTurnOptions = response.userTurnOptions
  const timestamp = null

  return { advanceBet, seatId, userTurnOptions, timestamp }
}

async function processAdvanceAction(this: RoomHandler, response: any) {
  const hideState = { timestamp: null }

  const showAdvanceActions = this.parseBool(response.userTurnOptions)
  const userAdvanceTurnOptions = showAdvanceActions ? getAdvanceTurnInfo.call(this, response) : null

  // Show/Hide advance actions
  if (userAdvanceTurnOptions) {
    this.fireAnimationEvent('table-player-advance-action-show', userAdvanceTurnOptions)
  } else {
    this.fireAnimationEvent('table-player-advance-action-hide', hideState)
  }
}

export default {
  requestMethod: advancePlayerActionRequest,
  responseHandlers: [{
    triggerAction: TABLE_EVENT.ADVANCE_PLAYER_ACTION,
    processMethod: processAdvanceAction
  }]
}
