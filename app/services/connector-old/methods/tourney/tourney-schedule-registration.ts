// import { TourneyConnector } from '../../connector'

async function tourneyScheduleRegistration(
  // this: TourneyConnector,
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
      userId: this._session.USER_ID,
      sessionId: this._session.SESSION_ID,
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
    console.error('Error at tourneyScheduleRegistration: ', err)
    return err
  }
}

// namespace ws/serverId:TournamentIdTD
export default {
  requestMethod: tourneyScheduleRegistration,
}
