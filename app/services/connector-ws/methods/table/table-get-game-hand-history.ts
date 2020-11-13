import { TableConnector } from '../../connector'
import * as util from '../../utils'

function processGameHandHistoryDetails(this: TableConnector, response: any) {
  const data: any = { handStrengthDetails: {}, timestamp: 0 }

  if (response && response.data && response.data.hands) {

    const hands: any = Object.entries(response.data.hands)
    for (const [key, value] of hands) {
      const communityCards = util.splitCardsUtil.call(this, this.parseString(value.communityCards.join()))
      const communityCardsRIT = util.splitCardsUtil.call(this, this.parseString(value.communityCardsRIT.join()))
      const playerDetails = value.playerDetails.map(player => {
        const holeCards = util.splitCardsUtil.call(this, this.parseString(player.holeCards.join()))

        return { ...player, holeCards }
      })

      data.handStrengthDetails[key] = { ...value, communityCards, communityCardsRIT, playerDetails }
      data.timestamp = this.parseInt(response.timestamp)
    }
  }

  // this.fireEvent('table-hand-history-response', data)
}

async function getGameHandHistory(this: TableConnector) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'HandHistoryRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      sessionId: session.SESSION_ID
    }
  )

  processGameHandHistoryDetails.call(this, response.classObj)
}

export default {
  requestMethod: getGameHandHistory
}
