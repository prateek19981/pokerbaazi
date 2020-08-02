// TODO: Remove following when done:
// @ts-nocheck

import {LoginConnector} from "../../connector";

async function alreadyOpenTableRequest(this: LoginConnector, lobbyId, gameType, gameId) {
  const request = {
    type: 'userPlayedTableRequest',
    classObj: {
      sessionId: this.session.sessionId,
      userId: this.session.userId,
      gameType: gameType,
      lobbyId: lobbyId,
      gameId: gameId,
    },
  }

  return await this.lobbySocket.emitAsync('request', request)
}

export default {
  requestMethod: alreadyOpenTableRequest,
}
