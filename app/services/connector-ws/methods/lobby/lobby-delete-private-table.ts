import { LobbyConnector } from '../../connector'

function processPrivateTable(this: LobbyConnector, response: any) {
  const source = response.classObj
  const result = { success: true, tables: [], message: null, maxTableCount: null, isSuccess: false }

  const allTables = source.privateTableDetails
  const isSuccess = this.parseInt(source.error) === 0

  if (isSuccess && allTables) {
    result.maxTableCount = this.parseInt(allTables.length)
  }
  result.isSuccess = isSuccess
  result.message = source.message

  return result
}

async function deletePrivateTable(this: LobbyConnector, gameType: number, id: string) {
  const session = this.getSession()
  try {
    const response: any = await this.emitAsync(
      'PlayersPrivateTableDisableRequest', {
        sessionId: session.SESSION_ID,
        userId: session.USER_ID,
        gameType: gameType,
        id: id
      }
    )
    return processPrivateTable.call(this, response)
  } catch {
    return { success: false }
  }

}

export default {
  requestMethod: deletePrivateTable
}
