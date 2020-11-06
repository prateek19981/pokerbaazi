import { TourneyConnector } from '../../connector'

function getRegistrationDetails(this: TourneyConnector, response) {
  if (response.classObj.action === 'TournamentRegResponse') {
    return { isRegistered: response.classObj.success, regMessage: response.classObj.message }
  } else return { isRegistered: !response.classObj.success, regMessage: response.classObj.message }
}

async function setUserRegistrationStatus(this: TourneyConnector, action, tournamentId, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response = await this._socket.emitAsync(
    'ScheduledTournmentRegRequest', {
      action: action,
      tournamentId: tournamentId,
      gameType: gameType,
      userId: session.USER_ID,
      sessionId: session.SESSION_ID,
    }
  )

  // return getRegistrationDetails(response)
  // this.emit('tourneyRegStatus', getRegistrationDetails(response))
}

export default {
  requestMethod: setUserRegistrationStatus,
}
