import { ADVANCE_PLAYER_ACTION_REQUEST } from '../dummy-connector-methods'
import { DummyRoomHandler } from '../../connector'
import { ACTION_ID } from '../../constants'

function getCurrentUserSeatId(this:DummyRoomHandler) {
  const user = this.userList.find(_user => _user.username === this.currentUser)
  return user?.seatId ?? -1
}

function getAdvanceTurnInfo(this: DummyRoomHandler, response: any) {
  const seatId = getCurrentUserSeatId.call(this)
  // const roundMaxBet = this.parseFloat(response.roundMaxBet) // To be changed
  const advanceBet = this.parseFloat(response.userTurnOptions[ACTION_ID["Call"]])
  const userTurnOptions = response.userTurnOptions
  const timestamp = null

  return { advanceBet, seatId, userTurnOptions, timestamp }
}

async function processAdvanceAction(this: DummyRoomHandler, response: any) {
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
  responseHandlers: [{
    triggerAction: ADVANCE_PLAYER_ACTION_REQUEST,
    processMethod: processAdvanceAction
  }]
}
