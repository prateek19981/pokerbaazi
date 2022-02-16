import { USER_BALANCE_INFO } from '../sfs-connector-methods'
import { SfsConnector } from '../../connector'
import * as SFS2X from 'sfs2x-api'

async function processUserBalanceInfo(this: SfsConnector, response) {
  const result: any = { success: true, balance: 0, maxBuyIn: 0, minBuyIn: 0 }
  result.balance = response.balance
  result.maxBuyIn = response.maxBuyIn
  result.minBuyIn = response.minBuyIn
  return result
}

async function getUserBalanceInfo(this: SfsConnector) {
  try {
    console.log("zoomloby11111..........")
    // this.sfs.send(new SFS2X.ExtensionRequest(USER_BALANCE_INFO, null))

    const response: any = await this.emitAsync(
      USER_BALANCE_INFO,
      null,
      [
        {
          triggerAction: USER_BALANCE_INFO,
          processMethod: processUserBalanceInfo,
        },
      ],
      10000,
    )
    console.log("zoomloby2222..........", response)
    return response[USER_BALANCE_INFO]
  } catch (err) {
    console.error(err)
    return { success: false }
  }
}

export default {
  requestMethod: getUserBalanceInfo,
}
