import { LobbyConnector } from '@services'

function processCashGameGroupListData(this: LobbyConnector, response: any) {
  const source = response.classObj
  const result = { cashGame: [], practiceGame: [], timestamp: 0 }

  if (source.cashGameGroupingDetails) {
    const data = source.cashGameGroupingDetails
    for (const coinType of Object.keys(data)) {
      for (const gameId of Object.keys(data[coinType])) {
        for (const bigBlind of Object.keys(data[coinType][gameId])) {
          const tableInfo = data[coinType][gameId][bigBlind]

          const gameVariant = this.parseInt(coinType) === 1 ? 'cashGame' : 'practiceGame'

          result[gameVariant].push({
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

    result.cashGame.sort((a, b) => this.parseInt(b.playersCount) - this.parseInt(a.playersCount))
    result.practiceGame.sort((a, b) => this.parseInt(b.playersCount) - this.parseInt(a.playersCount))
  }

  result.timestamp = this.parseInt(source.timestamp)

  this.fireDataEvent('lobby-refresh-cash-game-list', result)
}

export default {
  responseHandlers: [{
    triggerAction: 'RoomRefreshResponse',
    processMethod: processCashGameGroupListData
  }]
}
