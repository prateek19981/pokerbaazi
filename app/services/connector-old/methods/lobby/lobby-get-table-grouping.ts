import { LobbyConnector } from '../../connector'

const cyrb53 = function (str, seed = 0) {
  let h1 = 0xdeadbeef ^ seed
  let h2 = 0x41c6ce57 ^ seed
  for (let i = 0, ch; i < str.length; i++) {
    ch = str.charCodeAt(i)
    h1 = Math.imul(h1 ^ ch, 2654435761)
    h2 = Math.imul(h2 ^ ch, 1597334677)
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909)
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909)
  return 4294967296 * (2097151 & h2) + (h1 >>> 0)
}

const parseCashGameGroupingDetails = data => {
  const result = []
  const source = data.classObj.cashGameGroupingDetails
  for (const coinType of Object.keys(source)) {
    for (const gameId of Object.keys(source[coinType])) {
      for (const bigBlind of Object.keys(source[coinType][gameId])) {
        const id = 'card-' + cyrb53(`${coinType}-${gameId}-${bigBlind}`)
        result.push({ id, ...source[coinType][gameId][bigBlind] })
      }
    }
  }
  return result.sort((a, b) => b.playersCount - a.playersCount)
}

async function getTableGroupingList(this: LobbyConnector, lobbyId, gameType, authToken) {
  const socket = await this.getSocket(authToken)

  const request = {
    type: 'TableRequest',
    classObj: {
      lobbyId: lobbyId,
      gameId: 0,
      gameType: gameType,
      sessionId: this._session.SESSION_ID,
      userId: this._session.USER_ID,
    },
  }

  try {
    const response = await socket.emitAsync('request', request)
    const output = parseCashGameGroupingDetails(response)
    this.emit('tableResponse', output)
  } catch (err) {
    console.error('Error at getTableGroupingList: ', err)
    return err
  }
}

export default {
  requestMethod: getTableGroupingList,
}
