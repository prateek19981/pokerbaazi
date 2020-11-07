import { hash } from '@utils'
import { LobbyConnector } from '@services'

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
          const id = 'card-' + hash(`${coinType}-${gameId}-${bigBlind}`)
          data.cashGameGroupList.push({ id, ...source[coinType][gameId][bigBlind] })
        }
      }
    }
    data.timestamp = this.parseInt(response.timestamp)
  }

  data.cashGameGroupList.sort((a, b) => this.parseInt(b.playersCount) - this.parseInt(a.playersCount))

  this.emit('refreshCashGameGroup', data)
}

export default {
  responseHandlers: [{
    triggerAction: 'RoomRefreshResponse',
    processMethod: processCashGameGroupListData,
  }]
}
