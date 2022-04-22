import { ADVANCE_PLAYER_ACTION_REQUEST } from '../sfs-connector-methods'
import { RoomHandler, SfsConnector } from '../../connector'
import { ACTION_ID } from '../../constants'

async function advancePlayerActionRequest(this: RoomHandler, actionType) {
  const params = { actionType }
  this.sendExtensionRequest(ADVANCE_PLAYER_ACTION_REQUEST, params, this.room)
}

function getCurrentUserSeatId(this:RoomHandler) {
  const user = this.userList.find(_user => _user.username === SfsConnector.username)
  return user.seatId
}

function getAdvanceTurnInfo(this: RoomHandler, response: any) {
  const seatId = getCurrentUserSeatId.call(this)
  // const roundMaxBet = this.parseFloat(response.roundMaxBet) // To be changed
  const advanceBet = this.parseFloat(response.userTurnOptions[ACTION_ID["Call"]])
  const timestamp = null

  return { advanceBet, seatId, timestamp }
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
    triggerAction: ADVANCE_PLAYER_ACTION_REQUEST,
    processMethod: processAdvanceAction
  }]
}
