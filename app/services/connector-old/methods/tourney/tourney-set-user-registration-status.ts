import { TourneyConnector } from '../../connector'

function registrationResponseHandler(response) {
  return { success: response.success, message: response.message }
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
    const action = response.classObj.action

    if (action === 'TournamentRegResponse') {
      this.emit('tourneyRegResponse', registrationResponseHandler(response.classObj))
    } else {
      this.emit('tourneyUnRegResponse', registrationResponseHandler(response.classObj))
    }
  } catch (err) {
    console.error('Error at setUserRegistrationStatus: ', err)
    return err
  }
}

// namespace ws/serverId:TournamentIdTD
export default {
  requestMethod: setUserRegistrationStatus,
}
