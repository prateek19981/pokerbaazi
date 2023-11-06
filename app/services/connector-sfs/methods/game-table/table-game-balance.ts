import { Logger } from '@baazi-games/rn-services-logger'
import { TABLE_EVENT } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'

async function processUserBalanceInfo(this: RoomHandler, response) {
  Logger.info(`Backend - Event - ${TABLE_EVENT.USER_BALANCE}, params - ${JSON.stringify(response)}`)
  const result: any = { success: true, balance: 0, maxBuyIn: 0, minBuyIn: 0 }
  result.balance = response.balance
  result.maxBuyIn = response.maxBuyIn
  result.minBuyIn = response.minBuyIn
  return result
}

async function getUserBalanceInfo(this: RoomHandler) {
  try {
    const response: any = await this.emitAsync(
      TABLE_EVENT.USER_BALANCE,
      null,
      this.room.name,
      [
        {
          triggerAction: TABLE_EVENT.USER_BALANCE,
          processMethod: processUserBalanceInfo,
        },
      ],
      10000,
    )
    return response[TABLE_EVENT.USER_BALANCE]
  } catch (err) {
    Logger.error(`Backend - Event - ${TABLE_EVENT.USER_BALANCE} , error - ${JSON.stringify(err)}`)
    return { success: false }
  }
}

export default {
  requestMethod: getUserBalanceInfo,
}
