import { TableConnector } from '../../connector'
import * as util from './utils'

function processGameHandHistoryDetails(this: TableConnector, response: any) {
  const data: any = {}
  if (response && response.data && response.data.hands) {

    data.handStrengthDetails = {}
    for (const [key, value] of Object.entries(response.data.hands)) {
      const communityCards = util.splitCardsUtil.call(this, (value as any).communityCards.join())
      const communityCardsRIT = util.splitCardsUtil.call(this, (value as any).communityCardsRIT.join())
      const playerDetails = (value as any).playerDetails.map(player => {
        const holeCards = util.splitCardsUtil.call(this, player.holeCards.join())
        return { ...player, holeCards }
      })
      data.handStrengthDetails[key] = { ...(value as any), communityCards, communityCardsRIT, playerDetails }
    }
  }
  this.emit('handHistoryResponse', data)
}

async function getGameHandHistory(this: TableConnector) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'HandHistoryRequest', {
      roomId: this._roomId,
      gameType: this._gameType,
      sessionId: session.SESSION_ID,
    }
  )
  processGameHandHistoryDetails.call(this, response.classObj)
}

export default {
  requestMethod: getGameHandHistory,
  // triggerAction: 'handHistoryResponse',
}
