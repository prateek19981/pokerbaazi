import { TourneyConnector } from '../../connector'

function getRegistrationDetails(this: TourneyConnector, response: any) {
  if (response.action === 'TournamentRegResponse') {
    return { isRegistered: this.parseBool(response.success), regMessage: this.parseString(response.message) }
  } else return { isRegistered: !this.parseBool(response.success), regMessage: this.parseString(response.message) }
}

function processTourneyRegStatus(this: TourneyConnector, response: any) {
  this.fireEvent('tourney-reg-status', getRegistrationDetails.call(this, response))
}

async function setUserRegistrationStatus(this: TourneyConnector, action, tourneyId, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'ScheduledTournmentRegRequest', {
      action: action,
      tournamentId: tourneyId,
      gameType: gameType,
      userId: session.USER_ID,
      sessionId: session.SESSION_ID,
    }
  )

  processTourneyRegStatus.call(this, response.classObj)
}

export default {
  requestMethod: setUserRegistrationStatus
}
