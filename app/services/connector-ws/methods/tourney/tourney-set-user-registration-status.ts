import { TourneyConnector } from '../../connector'

function getRegistrationDetails(this: TourneyConnector, response: any) {
  const source = response.classObj

  if (source.action === 'TournamentRegResponse') {
    return { isRegistered: this.parseBool(source.success), regMessage: this.parseString(source.message) }
  } else {
    return { isRegistered: !this.parseBool(source.success), regMessage: this.parseString(source.message) }
  }
}

function processTourneyRegStatus(this: TourneyConnector, response: any) {
  const result = getRegistrationDetails.call(this, response)
  result.timestamp = response.classObj.timestamp

  this.fireEvent('tourney-reg-status', result)
}

async function setUserRegistrationStatus(this: TourneyConnector, action, tourneyId, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'ScheduledTournmentRegRequest', {
      onPress: action,
      tournamentId: tourneyId,
      gameType: gameType,
      userId: session.USER_ID,
      sessionId: session.SESSION_ID,
    }
  )

  processTourneyRegStatus.call(this, response)
}

export default {
  requestMethod: setUserRegistrationStatus
}
