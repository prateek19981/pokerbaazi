import { TABLE_EVENT, ZOOM_LOBBY_EVENT } from '../sfs-connector-methods'
import { RoomHandler, SfsConnector } from '../../connector'
import { Logger } from '@baazi-games/rn-services-logger'

function processUserStatistics(this: SfsConnector, params) {
  const source = params
  const result = { success: true, gameStats: {} }

  result.gameStats = {
    numberOfPlayedHands: this.parseInt(source.playedHands),
    wonHands: this.parseInt(source.wonHands),
    profit: this.parseInt(source.profit),
    showDown: this.parseInt(source.showDown),
    noShowDown: this.parseInt(source.noShowDown),
    flopSeen: this.parseInt(source.flopSeen),
    flopSeenOnSB: this.parseInt(source.flopSeenOnSB),
    flopSeenOnBB: this.parseInt(source.flopSeenOnBB),
    flopSeenOther: this.parseInt(source.flopSeenOther),
    totalBuyin: this.parseInt(source.totalBuyin),
  }
  return result
}

async function zoomUserStatisticsRequest(this: SfsConnector, uniquePlayerId: number, roomName:string) {
  try {
    const params = {
      id: uniquePlayerId,
    }
    const roomObject = this.sfs.getRoomByName(roomName)

    if (!roomObject?.containsUser(this.sfs.mySelf)) {
      throw (new Error(`${roomName} not connected`))
    }
    const response: any = await this.emitAsync(
      ZOOM_LOBBY_EVENT.USER_STATISTICS,
      params,
      roomName,
      [
        {
          triggerAction: ZOOM_LOBBY_EVENT.USER_STATISTICS,
          processMethod: processUserStatistics,
        },
      ],
      10000,
    )
    return response[ZOOM_LOBBY_EVENT.USER_STATISTICS]
  } catch (err) {
    Logger.error(err)
  }
}

async function gameUserStatisticsRequest(this:RoomHandler) {
  try {
    const params = null
    const response: any = await this.emitAsync(
      TABLE_EVENT.USER_STATISTICS,
      params,
      this.room.name,
      [
        {
          triggerAction: TABLE_EVENT.USER_STATISTICS,
          processMethod: processUserStatistics,
        },
      ],
      10000,
    )
    return response[TABLE_EVENT.USER_STATISTICS]
  } catch (err) {
    Logger.error(err)
  }
}

async function userStatisticsRequest(this: SfsConnector|RoomHandler, uniquePlayerId: number, roomName:string) {
  if (uniquePlayerId) {
    return await zoomUserStatisticsRequest.call(this as SfsConnector, uniquePlayerId, roomName)
  } else {
    return await gameUserStatisticsRequest.call(this as RoomHandler)
  }

}

export default {
  requestMethod: userStatisticsRequest,
  responseHandlers: [
    {
      triggerAction: TABLE_EVENT.USER_STATISTICS,
      processMethod: processUserStatistics,
    },
  ],
}
