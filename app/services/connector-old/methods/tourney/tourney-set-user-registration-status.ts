import { TourneyConnector } from '../../connector'

async function setUserRegistrationStatus(
  this: TourneyConnector,
  action,
  tournamentId,
  serverId,
  gameType,
) {
  const request = {
    type: 'ScheduledTournmentRegRequest',
    classObj: {
      action: action,
      tournamentId: tournamentId,
      gameType: gameType,
      userId: this.lobbyConnector._session.USER_ID,
      sessionId: this.lobbyConnector._session.SESSION_ID,
    },
  }

  try {
    const response = await this._socket.emitAsync('request', request)
    const action = response.classObj.action

    if (action === 'TournamentRegResponse') {
      this.emit('tourneyRegResponse', response)
    } else {
      this.emit('tourneyUnRegResponse', response)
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
