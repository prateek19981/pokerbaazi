import { LOBBY_EVENT } from '../sfs-connector-methods'
import { SfsConnector } from '../../connector'
import { Logger } from '@baazi-games/rn-services-logger/index'

async function processLobbyBalance(this:SfsConnector, response) {
  const result = { balance: null, practiceBalance: null }
  result.balance = response.realTotalBalance
  result.practiceBalance = response.playMoneyTotalBalance
  return result
}
async function getLobbyBalance(this:SfsConnector) {
  try {
    const params = null
    const response: any = await this.emitAsync(
      LOBBY_EVENT.BALANCE_REFRESH,
      params,
      null,
      [
        {
          triggerAction: LOBBY_EVENT.BALANCE_REFRESH,
          processMethod: processLobbyBalance,
        },
      ],
      10000,
    )
    return response[LOBBY_EVENT.BALANCE_REFRESH]
  } catch (err) {
    Logger.error(err)
  }
}

export default {
  requestMethod: getLobbyBalance,
  responseHandlers: [{
    triggerAction: LOBBY_EVENT.BALANCE_REFRESH,
    processMethod: processLobbyBalance
  }]
}
