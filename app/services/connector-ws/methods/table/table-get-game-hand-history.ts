import { TableConnector } from '../../connector'
import { splitCardsUtil } from '../../utils/util-functions'

function getGameHandHistoryDetails(response: any) {
  if (!response || !response.data.hands) return {}

  const handStrengthDetails: any = {}
  const data: any = response.data.hands
  for (const [key, value] of Object.entries(data)) {
    const communityCards = splitCardsUtil(value.communityCards.join())
    const communityCardsRIT = splitCardsUtil(value.communityCardsRIT.join())
    const playerDetails = value.playerDetails.map(player => {
      const holeCards = splitCardsUtil(player.holeCards.join())
      return { ...player, holeCards }
    })
    handStrengthDetails[key] = { ...value, communityCards, communityCardsRIT, playerDetails }
  }

  return { handStrengthDetails }
}

async function getGameHandHistory(this: TableConnector, roomId, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const request = {
    type: 'HandHistoryRequest',
    classObj: {
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    },
  }

  const response = await this._socket.emitAsync('request', request)
  return getGameHandHistoryDetails(response.classObj)
}

export default {
  requestMethod: getGameHandHistory,
  triggerAction: 'handHistoryResponse',
}
