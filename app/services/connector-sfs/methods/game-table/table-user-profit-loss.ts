import { TABLE_EVENT, ZOOM_LOBBY_EVENT } from '../sfs-connector-methods'
import { SfsConnector, RoomHandler } from '../../connector'
import { Logger } from '@baazi-games/rn-services-logger'

function processUserProfitLoss(this: SfsConnector, response) {
  const result = { userProfitLossList: [], userTotalCount: 0, userEvChopWinnings: 0 }
  let userTotalEvChopWinnings = 0
  if (response.userProfitList) {
    result.userProfitLossList = response.userProfitList.map((item) => {
      userTotalEvChopWinnings += this.parseFloat(item.userEvChopWinnings)
      return {
        username: this.parseString(item.userName),
        profit: this.parseFloat(item.profit),
        buyIn: this.parseFloat(item.buyIn),
        playerCount: this.parseInt(item.playerCount),
      }
    })
    result.userTotalCount = response.totalCount
    result.userEvChopWinnings = userTotalEvChopWinnings
  }
  return result
}

async function zoomUserProfitLossRequest(this: SfsConnector, uniquePlayerId: number, roomName:string) {
  try {
    const params = {
      id: uniquePlayerId,
    }
    const roomObject = this.sfs.getRoomByName(roomName)

    if (!roomObject?.containsUser(this.sfs.mySelf)) {
      throw (new Error(`${roomName} not connected`))
    }
    const response: any = await this.emitAsync(
      ZOOM_LOBBY_EVENT.USERS_PROFIT_LOSS,
      params,
      roomName,
      [
        {
          triggerAction: ZOOM_LOBBY_EVENT.USERS_PROFIT_LOSS,
          processMethod: processUserProfitLoss,
        },
      ],
      10000,
    )
    return response[ZOOM_LOBBY_EVENT.USERS_PROFIT_LOSS]
  } catch (err) {
    Logger.error(err)
  }
}

async function gameUserProfitLossRequest(this:RoomHandler) {
  try {
    const params = null
    const response: any = await this.emitAsync(
      TABLE_EVENT.USERS_PROFIT_LOSS,
      params,
      this.room.name,
      [
        {
          triggerAction: TABLE_EVENT.USERS_PROFIT_LOSS,
          processMethod: processUserProfitLoss,
        },
      ],
      10000,
    )
    return response[TABLE_EVENT.USERS_PROFIT_LOSS]
  } catch (err) {
    Logger.error(err)
  }
}

async function userProfitLossRequest(this:SfsConnector|RoomHandler, uniquePlayerId: number, roomName:string) {
  if (uniquePlayerId) {
    return await zoomUserProfitLossRequest.call(this as SfsConnector, uniquePlayerId, roomName)
  } else {
    return await gameUserProfitLossRequest.call(this as RoomHandler)
  }
}

export default {
  requestMethod: userProfitLossRequest,
  responseHandlers: [
    {
      triggerAction: TABLE_EVENT.USERS_PROFIT_LOSS,
      processMethod: processUserProfitLoss,
    },
  ],
}
