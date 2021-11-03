import * as SFS2X from 'sfs2x-api'
import { ADVANCE_PLAYER_ACTION_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'
import { ACTION_ID } from '../../constants'

function getAdvanceTurnInfo(this: RoomHandler, response: any) {
  const seatId = this.parseInt(response.seatId)
  // const roundMaxBet = this.parseFloat(response.roundMaxBet) // To be changed
  const advanceBet = this.parseFloat(response.userTurnOptions[ACTION_ID["Call"]])
  const timestamp = null

  return { advanceBet, seatId, timestamp }
}

async function advancePlayerActionRequest(this: RoomHandler, actionType, room) {
  try {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      actionType: actionType,
    })
    data.putUtfString('data', params)
    this.sfs.send(new SFS2X.ExtensionRequest(ADVANCE_PLAYER_ACTION_REQUEST, data, room))
  } catch (err) {
    console.error(err)
  }
}

async function processAdvanceAction(this: RoomHandler, response: any) {
  const hideState = { timestamp: null }

  const isFolded = this.parseBool(response.userTurnOptions) && response.isFolded // condition to be changed
  const showAdvanceActions = this.parseBool(response.userTurnOptions) && !isFolded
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
