import { TourneyConnector } from '../../connector'

function processTourneyRegStatus(this: TourneyConnector, response: any) {
  const source = response.classObj

  const result = { success: true, data: { regMessage: null, isUserRegistered: false, lateRegAvailable: false, tourneyStatus: null } }

  if (source.action === 'TournamentRegResponse') {

    if (this.parseInt(source.errorCode) === 1) {
      result.data.regMessage = 'You have insufficient balance. Kindly go the cashier to add more funds'
    } else if (this.parseInt(source.errorCode) === 2) {
      result.data.regMessage = 'There seems to be something wrong. Kindly try again or contact PokerBaazi support'
    } else {
      result.data.regMessage = this.parseString(source.message)
    }

    result.data.isUserRegistered = this.parseBool(source.success)

  } else {

    if (this.parseInt(source.errorCode) === 1) {
      result.data.regMessage = 'There seems to be something wrong. Kindly try again or contact PokerBaazi support'
    } else {
      result.data.regMessage = this.parseString(source.message)
    }

    result.data.isUserRegistered = !this.parseBool(source.success)

  }

  const regFlag = result.data.regMessage === 'Tournament unregistration closed'

  result.data.lateRegAvailable = this.parseBool(source.lateRegistration)
  result.data.tourneyStatus = result.data.isUserRegistered ? ((result.data.lateRegAvailable || regFlag) ? 0 : 2) : 1

  return result
}

async function setUserRegistrationStatus(this: TourneyConnector, action: string, tourneyId: number, gameType: number, userName: string) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  try {
    const response: any = await this.emitAsync(
      'ScheduledTournmentRegRequest', {
        action: action,
        tournamentId: tourneyId,
        gameType: gameType,
        userName: userName,
        userId: session.USER_ID,
        sessionId: session.SESSION_ID,
      },
    )
    return processTourneyRegStatus.call(this, response)
  } catch {
    return { success: false }
  }
}

export default {
  requestMethod: setUserRegistrationStatus
}
