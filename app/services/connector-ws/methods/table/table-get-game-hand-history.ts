import { TableConnector } from '../../connector'
import * as util from './utils'

function getGameHandHistoryDetails(response: any) {
  if (!response || !response.data.hands) return {}

  const handStrengthDetails: any = {}
  const data: any = response.data.hands
  for (const [key, value] of Object.entries(data)) {
    const communityCards = util.splitCardsUtil((value as any).communityCards.join())
    const communityCardsRIT = util.splitCardsUtil((value as any).communityCardsRIT.join())
    const playerDetails = (value as any).playerDetails.map(player => {
      const holeCards = util.splitCardsUtil(player.holeCards.join())
      return { ...player, holeCards }
    })
    handStrengthDetails[key] = { ...(value as any), communityCards, communityCardsRIT, playerDetails }
  }

  return { handStrengthDetails }
}

async function getGameHandHistory(this: TableConnector, roomId, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response = await this._socket.emitAsync(
    'HandHistoryRequest', {
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  )

  return getGameHandHistoryDetails(response.classObj)
}

export default {
  requestMethod: getGameHandHistory,
  // triggerAction: 'handHistoryResponse',
}
