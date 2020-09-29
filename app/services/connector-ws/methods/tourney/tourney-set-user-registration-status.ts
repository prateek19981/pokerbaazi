import { TourneyConnector } from '../../connector'

function getRegistrationDetails(response) {
  if (response.classObj.action === 'TournamentRegResponse') {
    return { isRegistered: response.classObj.success, message: response.classObj.message }
  } else return { isRegistered: !response.classObj.success, message: response.classObj.message }
}

async function setUserRegistrationStatus(this: TourneyConnector, action, tournamentId, serverId, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const request = {
    type: 'ScheduledTournmentRegRequest',
    classObj: {
      action: action,
      tournamentId: tournamentId,
      gameType: gameType,
      userId: session.USER_ID,
      sessionId: session.SESSION_ID,
    },
  }

  // console.log("request", request)
  const response = await this._socket.emitAsync('request', request)
  // console.log("response", response)

  this.emit('tourneyRegStatus', getRegistrationDetails(response))
}

export default {
  requestMethod: setUserRegistrationStatus,
}
