import { TourneyConnector } from '../../connector'

function getRegistrationDetails(this: TourneyConnector, response) {
  return (response.classObj.action === 'TournamentRegResponse')
    ? { isRegistered: response.classObj.success, regMessage: this.parseString(response.classObj.message) }
    : { isRegistered: !response.classObj.success, regMessage: this.parseString(response.classObj.message) }
}

function processTourneyRegStatus(this: TourneyConnector, response) {
  this.emit('tourneyRegStatus', getRegistrationDetails.call(this, response))
}

async function setUserRegistrationStatus(this: TourneyConnector, action, tournamentId, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'ScheduledTournmentRegRequest', {
      action: action,
      tournamentId: tournamentId,
      gameType: gameType,
      userId: session.USER_ID,
      sessionId: session.SESSION_ID,
    }
  )

  processTourneyRegStatus.call(this, response.classObj)
  // return getRegistrationDetails(response)
  // this.emit('tourneyRegStatus', getRegistrationDetails(response))
}

export default {
  requestMethod: setUserRegistrationStatus,
}
