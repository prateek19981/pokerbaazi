import { TourneyConnector } from '../../connector'

/**
 * @param type = Type of tournament
 * observe = 0, register = 1, unRegister = 2, noChips = 3, joinNow = 4, noTickets = 5, lateReg = 6,
 * @param coinType = Type of coin
 * @param isLateReg = Late registration available or not
 * @param status = Status of tournament
 */

function getTourneyStatus(this: TourneyConnector, type, coinType, isLateReg, status, joinNow) {
  if (status === 5 || status === 6) return 0

  if (type === 1 && status === 8) {
    return 8
  } else if (type === 1) {
    return type
  } else if (type === 3) {
    if (coinType === 8) return 5
    else return 6
  } else if (type === 4) {
    if (joinNow) {
      if (isLateReg === 1) return 11
      return type
    }
    return 0
  } else if (type === 0) {
    return 9
  } else if (type === 2) return type
  else return 0
}

function processMainTourneyDetails(this: TourneyConnector, response) {
  const data: any = { timestamp: 0 }

  if (response) {
    data.prizeList = response.tournamentPriceList.map(ele => ({
      label: this.parseString(ele.lable),
      visible: this.parseString(ele.visible) === 'true',
      value: this.parseString(ele.value)
    }))

    data.playerEntriesList = response.tournamentPlayerList.map(ele => ({
      rank: this.parseInt(ele.rank),
      walletAmount: this.parseFloat(ele.walletAmount),
      userName: this.parseString(ele.userName),
      bountyAmount: parseFloat(ele.bountyAmount),
      status: parseInt(ele.status),
    }))

    const mainTourneyDetails: any = response.details

    data.description = this.parseString(mainTourneyDetails.tournmentDesc)
    data.prizeAmount = this.parseFloat(mainTourneyDetails.tournmentPrize)
    data.reEntries = this.parseInt(mainTourneyDetails.tournmentRebuyInCount)
    data.status = this.parseInt(mainTourneyDetails.tournmentStatus)
    data.buyIn = this.parseInt(mainTourneyDetails.tournmentBuyIn)
    data.startingStake = this.parseInt(mainTourneyDetails.startingStake)
    data.averageStake = this.parseInt(mainTourneyDetails.averageStake)
    data.breakIn = this.parseInt(mainTourneyDetails.nextBreak)
    data.currentLevel = this.parseInt(mainTourneyDetails.currentLevel)
    data.lateRegEndTime = this.parseString(mainTourneyDetails.lateRegEndTime)
    data.regButtonType = this.parseInt(mainTourneyDetails.tournmentRegButtonType)
    data.regStartTime = this.parseString(mainTourneyDetails.regStartTime)
    data.tourneyStartTime = this.parseString(mainTourneyDetails.tournmentStartTime)
    data.lateRegEndLevel = this.parseInt(mainTourneyDetails.lateRegEndLevel)
    data.tourneyStatus = getTourneyStatus.call(this, data.registerType, mainTourneyDetails.tournmentCoinType, data.lateRegAvailable, mainTourneyDetails.tournmentStatus, data.joinNow)
    data.smallestStake = this.parseInt(mainTourneyDetails.smallestStake)
    data.largestStake = this.parseInt(mainTourneyDetails.largestStake)
    data.nextLevel = this.parseInt(mainTourneyDetails.nextLevel)
    data.entrants = this.parseInt(mainTourneyDetails.tournmentRegPlayerCount)
    data.tourneyName = this.parseString(mainTourneyDetails.tournmentName)
    data.isBounty = this.parseBool(mainTourneyDetails.bountyTournament)
    data.lateRegAvailable = this.parseBool(data.lateRegAvailable)

    mainTourneyDetails.nextLevelIn && (data.nextLevelIn = this.parseInt(mainTourneyDetails.nextLevelIn))

    response.tournamentTablesList &&
    (data.tableList = response.tournamentTablesList.map(el => ({
      playerCount: this.parseInt(el.currentPlayersCount),
      status: this.parseInt(el.status),
      maxStake: this.parseInt(el.largestStake),
      minStake: this.parseInt(el.smallestStake),
      tournamentId: this.parseInt(el.tournamentId),
      tableId: this.parseInt(el.tableId),
      tableName: this.parseString(el.tableName),
    })))

    if (response.childTournamentDetails) {
      data.satelliteTourneyList = response.childTournamentDetails.map(ele => ({
        tourneyPlayerCount: this.parseInt(ele.tournamentPlayerCount),
        tourneyWinAmount: this.parseFloat(ele.tournamentWinAmount),
        tourneyStatus: this.parseInt(ele.tournamentStatus),
        buyIn: this.parseInt(ele.buyIn),
        entryFee: this.parseFloat(ele.entryFee),
        tourneyName: this.parseString(ele.tournamentName),
        tourneyStartTime: this.parseString(ele.tournamentStartTime),
        serverURL: this.parseString(ele.serverURL),
        serverId: this.parseInt(ele.serverId),
        tourneyId: this.parseInt(ele.id),
      }))
      data.satelliteTourneyCount = this.parseInt(response.childTournamentDetails.length)
    } else data.satelliteTourneyList = []

    const winnerList = response.tournamentWinnerList

    if (winnerList) {
      data.winnerList = winnerList.map(ele => ({
        rank: this.parseInt(ele.rank),
        playerName: this.parseString(ele.userName),
        winAmount: this.parseFloat(ele.prizeDetails),
      }))
    } else data.winnerList = null

    data.parentTourneyDetails = []

    if (response.parentTournamentDetails) {
      data.parentTourneyDetails.push({
        tourneyPlayerCount: this.parseInt(response.parentTournamentDetails.tournamentPlayerCount),
        tourneyWinAmount: this.parseFloat(response.parentTournamentDetails.tournamentWinAmount),
        tourneyStatus: this.parseInt(response.parentTournamentDetails.tournamentStatus),
        buyIn: this.parseInt(response.parentTournamentDetails.buyIn),
        entryFee: this.parseFloat(response.parentTournamentDetails.entryFee),
        tourneyName: this.parseString(response.parentTournamentDetails.tournamentName),
        tourneyStartTime: this.parseString(response.parentTournamentDetails.tournamentStartTime),
        serverURL: this.parseString(response.parentTournamentDetails.serverURL),
        serverId: this.parseInt(response.parentTournamentDetails.serverId),
        tourneyId: this.parseInt(response.parentTournamentDetails.id),
      })
    }

    data.isUserRegistered = this.parseString(response.isRegisteredUser) === 'true'
    data.timestamp = this.parseInt(response.timestamp)

  }
  this.emit('game-main-tourney-details-response', data)
}

async function getDetails(this: TourneyConnector, tournamentId, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'TournamentDetailsRequest', {
      tournamentId: tournamentId,
      gameType: gameType,
      userId: session.USER_ID,
      sessionId: session.SESSION_ID
    }
  )

  processMainTourneyDetails.call(this, response.classObj)
}

export default {
  requestMethod: getDetails,
  responseHandlers: [{
    triggerAction: 'TournamentDetailsResponse',
    processMethod: processMainTourneyDetails
  }]
}
