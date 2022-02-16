import { GAME_USER_BALANCE } from '../sfs-connector-methods'
import { RoomHandler } from '../../connector'
import * as SFS2X from 'sfs2x-api'

async function processUserBalanceInfo(this: RoomHandler, response) {
  const result: any = { success: true, balance: 0, maxBuyIn: 0, minBuyIn: 0 }
  result.balance = response.balance
  result.maxBuyIn = response.maxBuyIn
  result.minBuyIn = response.minBuyIn
  return result
}

async function getUserBalanceInfo(this: RoomHandler) {
  try {
    console.log("game111.........")

    // this.sfs.send(new SFS2X.ExtensionRequest(GAME_USER_BALANCE, null, this.room))

    const response: any = await this.emitAsync(
      GAME_USER_BALANCE,
      null,
      [
        {
          triggerAction: GAME_USER_BALANCE,
          processMethod: processUserBalanceInfo,
        },
      ],
      10000,
    )
    console.log("game2222.........", response)
    return response[GAME_USER_BALANCE]
  } catch (err) {
    console.error(err)
    // return { success: false }
  }
}

export default {
  requestMethod: getUserBalanceInfo,
}
