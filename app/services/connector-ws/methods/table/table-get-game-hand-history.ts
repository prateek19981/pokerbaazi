import { TableConnector } from '../../connector'
import * as util from './utils'

function getGameHandHistoryDetails(this: TableConnector, response: any) {
  if (response && response.data.hands) {

    const handStrengthDetails: any = {}
    const data: any = Object.entries(response.data.hands)

    for (const [key, value] of data) {
      const communityCards = util.splitCardsUtil.call(this, value.communityCards.join())
      const communityCardsRIT = util.splitCardsUtil.call(this, value.communityCardsRIT.join())
      const playerDetails = value.playerDetails.map(player => {
        const holeCards = util.splitCardsUtil.call(this, player.holeCards.join())

        return { ...player, holeCards }
      })

      handStrengthDetails[key] = { ...value, communityCards, communityCardsRIT, playerDetails }
    }

    return { handStrengthDetails }
  }

  return { handStrengthDetails: {} }
}

async function getGameHandHistory(this: TableConnector) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'HandHistoryRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      sessionId: session.SESSION_ID,
    }
  )

  // return getGameHandHistoryDetails(response.classObj)
}

export default {
  requestMethod: getGameHandHistory,
  // triggerAction: 'handHistoryResponse',
}
