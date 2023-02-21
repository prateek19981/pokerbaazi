import { LobbyConnector } from '../../connector'

function processPrivateTable(this: LobbyConnector, response: any) {
  const source = response.classObj
  const result = { table: null, message: null, errorCode: 0, success: true }

  const isSuccess = source.error === 0

  if (source && isSuccess) {
    result.table = {
      id: this.getId('table', this.parseString(source.roomId)),
      roomId: this.parseInt(source.roomId),
      gameId: this.parseInt(source.gameId),
      lobbyId: this.parseInt(source.lobbyId),
      inviteCode: this.parseInt(source.inviteCode),
      smallBlind: this.parseInt(source.smallBlind),
      bigBlind: this.parseInt(source.bigBlind),
      serverId: this.parseInt(source.serverId),
      serverUrl: this.parseString(source.serverURL),
      numberOfSeats: this.parseInt(source.maxPlayers),
    }

  } else {
    result.table = null
    result.message = source.message
  }

  return result
}

async function joinPrivateTable(this: LobbyConnector, gameType: number, inviteCode: string) {
  const session = this.getSession()
  try {
    const response: any = await this.emitAsync('PlayersPrivateTableAuthRequest', {
      sessionId: session.SESSION_ID,
      userId: session.USER_ID,
      gameType,
      inviteCode,
    })
    return processPrivateTable.call(this, response)
  } catch {
    return { success: false }
  }
}

export default {
  requestMethod: joinPrivateTable
}
