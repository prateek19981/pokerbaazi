import { TourneyConnector } from '../../connector'

function processTourneyRegStatus(this: TourneyConnector, response: any) {
  const source = response.classObj

  const result = { regMessage: null, isUserRegistered: false, lateRegAvailable: false, tourneyStatus: null }

  if (source.action === 'TournamentRegResponse') {
    console.log('source', source)

    if (this.parseInt(source.errorCode) === 1) {
      result.regMessage = 'You have insufficient balance. Kindly go the cashier to add more funds'
    } else if (this.parseInt(source.errorCode) === 2) {
      result.regMessage = 'There seems to be something wrong. Kindly try again or contact PokerBaazi support'
    } else {
      result.regMessage = this.parseString(source.message)
    }

    result.isUserRegistered = this.parseBool(source.success)

  } else {

    if (this.parseInt(source.errorCode) === 1) {
      result.regMessage = 'There seems to be something wrong. Kindly try again or contact PokerBaazi support'
    } else {
      result.regMessage = this.parseString(source.message)
    }

    result.isUserRegistered = !this.parseBool(source.success)

  }

  const regFlag = result.regMessage === 'Tournament UnRegistration closed'

  result.lateRegAvailable = this.parseBool(source.lateRegistration)
  result.tourneyStatus = result.isUserRegistered ? ((result.lateRegAvailable || regFlag) ? 0 : 2) : 1

  return result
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
