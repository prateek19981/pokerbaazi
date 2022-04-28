import { GAME_USER_BALANCE } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'
import { Logger } from '../../../../services/logger'

async function processUserBalanceInfo(this: RoomHandler, response) {
  Logger.addLog(`Timestamp - ${new Date().toLocaleTimeString()} Backend Event- User Balance Info, params - ${JSON.stringify(response)}`)
  const result: any = { success: true, balance: 0, maxBuyIn: 0, minBuyIn: 0 }
  result.balance = response.balance
  result.maxBuyIn = response.maxBuyIn
  result.minBuyIn = response.minBuyIn
  return result
}

async function getUserBalanceInfo(this: RoomHandler) {
  try {
    const response: any = await this.emitAsync(
      GAME_USER_BALANCE,
      null,
      this.room._name,
      [
        {
          triggerAction: GAME_USER_BALANCE,
          processMethod: processUserBalanceInfo,
        },
      ],
      10000,
    )
    return response[GAME_USER_BALANCE]
  } catch (err) {
    Logger.addLog(`Timestamp - ${new Date().toLocaleTimeString()} Backend Event- User Balance Info , error - ${JSON.stringify(err)}`)
    return { success: false }
  }
}

export default {
  requestMethod: getUserBalanceInfo,
}
