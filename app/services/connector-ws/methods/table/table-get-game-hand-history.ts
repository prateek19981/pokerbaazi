import { TableConnector } from '../../connector'
import * as util from './utils'

function getGameHandHistoryDetails(this: TableConnector, response: any) {
  if (!response || !response.data.hands) return {}

  const handStrengthDetails: any = {}
  const data: any = response.data.hands
  for (const [key, value] of Object.entries(data)) {
    const communityCards = util.splitCardsUtil.call(this, (value as any).communityCards.join())
    const communityCardsRIT = util.splitCardsUtil.call(this, (value as any).communityCardsRIT.join())
    const playerDetails = (value as any).playerDetails.map(player => {
      const holeCards = util.splitCardsUtil.call(this, player.holeCards.join())
      return { ...player, holeCards }
    })
    handStrengthDetails[key] = { ...(value as any), communityCards, communityCardsRIT, playerDetails }
  }

  return { handStrengthDetails }
}

async function getGameHandHistory(this: TableConnector) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response = await this._socket.emitAsync(
    'HandHistoryRequest', {
      roomId: this._roomId,
      gameType: this._gameType,
      sessionId: session.SESSION_ID,
    }
  )

  // return getGameHandHistoryDetails(response.classObj)
}

export default {
  requestMethod: getGameHandHistory,
  // triggerAction: 'handHistoryResponse',
}
