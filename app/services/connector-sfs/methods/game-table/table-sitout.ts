import * as SFS2X from 'sfs2x-api'
import { SITOUT_REQUEST } from '../sfs-connector-methods'
import { RoomHandler, SfsConnector } from '../../connector'

function getUserStatusInfo(this: RoomHandler, params: any) {
  const result = {
    seatId: null,
    status: 'none',
    gameHandId: null,
    timestamp: 0,
  }
  const currentUserSeatId = this.userList.find(user => user.username === SfsConnector.username)

  result.seatId = currentUserSeatId.seatId
  result.status = 'none'
  result.gameHandId = this.parseInt(this.gameHandId)
  result.timestamp = params.timestamp

  return result
}

async function sitOutRequest(this: RoomHandler, doSitOut, sitOutType) {
  try {
    const data = new SFS2X.SFSObject()
    const params = JSON.stringify({
      doSitOut: doSitOut,
      sitOutType: sitOutType,
    })
    data.putUtfString('data', params)
    this.sfs.send(new SFS2X.ExtensionRequest(SITOUT_REQUEST, data, this.room))
  } catch (err) {
    console.error(err)
  }
}

async function processSitOut(this: RoomHandler, params) {
  const reJoin = { timestamp: null }
  if (!params.sitOutMap.sitOutNextHand) {
    const userStatus = getUserStatusInfo.call(this, params)
    this.fireAnimationEvent('table-rejoin-hide', reJoin)
    this.fireAnimationEvent('table-player-status', userStatus)
  }
}

export default {
  requestMethod: sitOutRequest,
  responseHandlers: [
    {
      triggerAction: SITOUT_REQUEST,
      processMethod: processSitOut,
    },
  ],
}
