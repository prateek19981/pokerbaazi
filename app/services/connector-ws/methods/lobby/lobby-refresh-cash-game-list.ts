import { hash } from '@utils'
import { LobbyConnector } from '@services'

function parseCashGameGroupListData(this: LobbyConnector, data) {

  const result = []
  const source = data.cashGameGroupingDetails

  for (const coinType of Object.keys(source)) {
    for (const gameId of Object.keys(source[coinType])) {
      for (const bigBlind of Object.keys(source[coinType][gameId])) {
        const id = 'card-' + hash(`${coinType}-${gameId}-${bigBlind}`)
        result.push({ id, ...source[coinType][gameId][bigBlind] })
      }
    }
  }

  return result.sort((a, b) => b.playersCount - a.playersCount)
}

export default {
  responseHandlers: [{
    triggerAction: 'RoomRefreshResponse',
    mobxEventName: 'refreshCashGameGroup',
    processMethod: parseCashGameGroupListData,
  }]
}
