import { hash } from '@utils'
import { LobbyConnector } from '@services'

function processCashGameGroupListData(this: LobbyConnector, response) {
  const source = response.classObj
  const result = {
    cashGameGroupList: [],
    timestamp: 0
  }

  if (source.cashGameGroupingDetails) {
    const data = source.cashGameGroupingDetails
    for (const coinType of Object.keys(data)) {
      for (const gameId of Object.keys(data[coinType])) {
        for (const bigBlind of Object.keys(data[coinType][gameId])) {
          const tableInfo = data[coinType][gameId][bigBlind]
          result.cashGameGroupList.push({
            id: this.getId('card', `${coinType}-${gameId}-${bigBlind}`),
            gameId: this.parseInt(gameId),
            coinType: this.parseInt(coinType),
            bigBlind: this.parseInt(bigBlind),
            smallBlind: this.parseInt(tableInfo.smallBlind),
            playersCount: this.parseInt(tableInfo.playersCount),
            minBuyIn: this.parseInt(tableInfo.minBuyIn),
          })
        }
      }
    }

    result.cashGameGroupList.sort((a, b) => this.parseInt(b.playersCount) - this.parseInt(a.playersCount))
  }

  result.timestamp = this.parseInt(source.timestamp)

  this.fireEvent('lobby-auto-refresh-cash-game-group', result)
}

export default {
  responseHandlers: [{
    triggerAction: 'RoomRefreshResponse',
    processMethod: processCashGameGroupListData
  }]
}
