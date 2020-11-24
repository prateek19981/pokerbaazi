import { TourneyConnector } from '../../connector'

function processTourneyRegStatus(this: TourneyConnector, response: any) {
  const source = response.classObj

  if (source.action === 'TournamentRegResponse') {
    return { isRegistered: this.parseBool(source.success), regMessage: this.parseString(source.message) }
  } else {
    return { isRegistered: !this.parseBool(source.success), regMessage: this.parseString(source.message) }
  }
}

async function setUserRegistrationStatus(this: TourneyConnector, action, tourneyId, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'ScheduledTournmentRegRequest', {
      action: action,
      tournamentId: tourneyId,
      gameType: gameType,
      userName: session.USERNAME,
      userId: session.USER_ID,
      sessionId: session.SESSION_ID,
    }
  )

  return processTourneyRegStatus.call(this, response)
}

export default {
  requestMethod: setUserRegistrationStatus
}
