import { TableConnector } from '../../connector'

// function processQuitTable(this: TableConnector, response: any) {
//   if (response) {
//     this.fireEvent('table-quit-table', { isSuccess: true })
//   }
// }

async function quit(this: TableConnector) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'QuitTableRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      sessionId: session.SESSION_ID
    }
  )

  console.log('Quit response: ', response)

  return response

  // processQuitTable.call(this, response.classObj)
}

export default {
  requestMethod: quit
}
