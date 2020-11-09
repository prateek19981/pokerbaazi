import { hash } from '@utils'
import { LobbyConnector } from '@services'
import { getGameVariant } from '../../utils'

function processCashGameGroupListData(this: LobbyConnector, response) {
  const data = {
    cashGameGroupList: [],
    timestamp: 0
  }

  if (response && response.cashGameGroupingDetails) {
    const source = response.cashGameGroupingDetails
    for (const coinType of Object.keys(source)) {
      for (const gameId of Object.keys(source[coinType])) {
        for (const bigBlind of Object.keys(source[coinType][gameId])) {
          const id = this.getId('card', `${coinType}-${gameId}-${bigBlind}`)
          const tableInfo = source[coinType][gameId][bigBlind]
          data.cashGameGroupList.push({
            id,
            gameId: this.parseInt(gameId),
            coinType: this.parseInt(coinType),
            bigBlind: this.parseInt(bigBlind),
            smallBlind: this.parseInt(tableInfo.smallBlind),
            playersCount: this.parseInt(tableInfo.playersCount),
            minBuyIn: this.parseInt(tableInfo.minBuyIn),
            gameVariant: getGameVariant(this.parseString(gameId))
          })
        }
      }
    }

    data.timestamp = this.parseInt(response.timestamp)
    data.cashGameGroupList.sort((a, b) => this.parseInt(b.playersCount) - this.parseInt(a.playersCount))
  }

  this.fireEvent('lobby-auto-refresh-cash-game-group', data)
}

export default {
  responseHandlers: [{
    triggerAction: 'RoomRefreshResponse',
    processMethod: processCashGameGroupListData
  }]
}
