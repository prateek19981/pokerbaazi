import { TourneyTableConnector } from '../../connector'

function getRegistrationDetails(response) {
  if (response.classObj.action === 'TournamentRegResponse') {
    return { isRegistered: response.classObj.success, regMessage: response.classObj.message }
  } else return { isRegistered: !response.classObj.success, regMessage: response.classObj.message }
}

async function setUserRegistrationStatus(this: TourneyTableConnector, action, tournamentId, serverId, gameType) {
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

  const response = await this._socket.emitAsync('request', request)
  return getRegistrationDetails(response)
  // this.emit('tourneyRegStatus', getRegistrationDetails(response))
}

export default {
  requestMethod: setUserRegistrationStatus,
}
