import * as SFS2X from 'sfs2x-api'
import { ADVANCE_PLAYER_ACTION_REQUEST } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'
import { ACTION_ID } from '../../constants'

async function advancePlayerActionRequest(this: RoomHandler, actionType) {
  try {
    const roomObject = this.sfs.getRoomByName(this.room._name)
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      actionType: actionType,
    })
    data.putUtfString('data', params)
    this.sfs.send(new SFS2X.ExtensionRequest(ADVANCE_PLAYER_ACTION_REQUEST, data, roomObject))
  } catch (err) {
    console.error(err)
  }
}

function getCurrentUserSeatId(this:RoomHandler) {
  const user = this.userList.find(_user => _user.username === this.sfs.mySelf._name)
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
