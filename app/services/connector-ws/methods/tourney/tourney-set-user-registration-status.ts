import { TourneyConnector } from '../../connector'

function registrationResponseHandler(response) {
  if (response.classObj.action === 'TournamentRegResponse') {
    return { isRegistered: response.classObj.success, message: response.classObj.message }
  } else return { isRegistered: !response.classObj.success, message: response.classObj.message }
}

async function setUserRegistrationStatus(
  this: TourneyConnector,
  action,
  tournamentId,
  serverId,
  gameType,
) {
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

  try {
    const response = await this._socket.emitAsync('request', request)
    this.emit('tourneyRegStatus', registrationResponseHandler(response))
  } catch (err) {
    console.error('Error at setUserRegistrationStatus: ', err)
    return err
  }
}

// namespace ws/serverId:TournamentIdTD
export default {
  requestMethod: setUserRegistrationStatus,
}
