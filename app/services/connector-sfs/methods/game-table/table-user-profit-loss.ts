import { USERS_PROFIT_LOSS_REQUEST } from '../sfs-connector-methods'
import { SfsConnector } from '../../connector'
import { Logger } from '@baazi-games/rn-services-logger'

function processUserProfitLoss(this: SfsConnector, response) {
  if (response.userProfitList) {
    return response.userProfitList.map((item) => ({
      username: this.parseString(item.userName),
      profit: this.parseFloat(item.profit),
      buyIn: this.parseFloat(item.buyIn),
    }))
  }
  return []
}

async function userProfitLossRequest(this: SfsConnector, uniquePlayerId: number, roomName) {
  try {
    const params = {
      id: uniquePlayerId,
    }
    const roomObject = this.sfs.getRoomByName(roomName)

    if (!roomObject?.containsUser(this.sfs.mySelf)) {
      throw (new Error(`${roomName} not connected`))
    }
    const response: any = await this.emitAsync(
      USERS_PROFIT_LOSS_REQUEST,
      params,
      roomName,
      [
        {
          triggerAction: USERS_PROFIT_LOSS_REQUEST,
          processMethod: processUserProfitLoss,
        },
      ],
      10000,
    )
    return response[USERS_PROFIT_LOSS_REQUEST]
  } catch (err) {
    Logger.error(err)
  }
}

export default {
  requestMethod: userProfitLossRequest,
  responseHandlers: [
    {
      triggerAction: USERS_PROFIT_LOSS_REQUEST,
      processMethod: processUserProfitLoss,
    },
  ],
}
