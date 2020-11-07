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

// @ts-ignore
function processMainTourneyDetails(this: TourneyConnector, data) {
  if (!data) return {}
  const res: any = {}

  res.prizeList = data.tournamentPriceList.map(ele => ({
    label: this.parseString(ele.lable),
    visible: ele.visible === 'true',
    value: this.parseString(ele.value),
  }))

  res.playerEntriesList = data.tournamentPlayerList.map(ele => ({
    rank: this.parseInt(ele.rank),
    walletAmount: this.parseFloat(ele.walletAmount),
    userName: this.parseString(ele.userName),
    bountyAmount: parseFloat(ele.bountyAmount),
    status: parseInt(ele.status),
  }))

  const MainTourneyDetails: any = data.details

  res.description = this.parseString(MainTourneyDetails.tournmentDesc)
  res.prizeAmount = this.parseFloat(MainTourneyDetails.tournmentPrize)
  res.reEntries = this.parseInt(MainTourneyDetails.tournmentRebuyInCount)
  res.status = this.parseInt(MainTourneyDetails.tournmentStatus)
  res.buyIn = this.parseInt(MainTourneyDetails.tournmentBuyIn)
  res.startingStake = this.parseInt(MainTourneyDetails.startingStake)
  res.averageStake = this.parseInt(MainTourneyDetails.averageStake)
  res.breakIn = this.parseInt(MainTourneyDetails.nextBreak)
  res.currentLevel = this.parseInt(MainTourneyDetails.currentLevel)
  res.lateRegEndTime = this.parseString(MainTourneyDetails.lateRegEndTime)
  res.regButtonType = this.parseInt(MainTourneyDetails.tournmentRegButtonType)
  res.regStartTime = this.parseInt(MainTourneyDetails.regStartTime)
  res.tourneyStartTime = this.parseString(MainTourneyDetails.tournmentStartTime)
  res.lateRegEndLevel = this.parseInt(MainTourneyDetails.lateRegEndLevel)
  res.tourneyStatus = getTourneyStatus.call(this, data.registerType, MainTourneyDetails.tournmentCoinType, data.lateRegAvailable, MainTourneyDetails.tournmentStatus, data.joinNow)
  res.smallestStake = this.parseInt(MainTourneyDetails.smallestStake)
  res.largestStake = this.parseInt(MainTourneyDetails.largestStake)
  res.nextLevel = this.parseInt(MainTourneyDetails.nextLevel)
  res.entrants = this.parseInt(MainTourneyDetails.tournmentRegPlayerCount)
  res.tourneyName = this.parseString(MainTourneyDetails.tournmentName)
  res.isBounty = this.parseBool(MainTourneyDetails.bountyTournament)
  res.lateRegAvailable = this.parseBool(data.lateRegAvailable)

  MainTourneyDetails.nextLevelIn && (res.nextLevelIn = this.parseInt(MainTourneyDetails.nextLevelIn))

  data.tournamentTablesList &&
  (res.tableList = data.tournamentTablesList.map(el => ({
    playerCount: this.parseInt(el.currentPlayersCount),
    status: this.parseInt(el.status),
    maxStake: this.parseInt(el.largestStake),
    minStake: this.parseInt(el.smallestStake),
    tournamentId: this.parseInt(el.tournamentId),
    tableId: this.parseInt(el.tableId),
    tableName: this.parseString(el.tableName),
  })))

  if (data.childTournamentDetails) {
    res.satelliteTourneyList = data.childTournamentDetails.map(ele => ({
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
    res.satelliteTourneyCount = data.childTournamentDetails.length
  } else res.satelliteTourneyList = []

  const winnerList = data.tournamentWinnerList

  if (winnerList) {
    res.winnerList = winnerList.map(ele => ({
      rank: this.parseInt(ele.rank),
      playerName: this.parseString(ele.userName),
      winAmount: this.parseFloat(ele.prizeDetails),
    }))
  } else res.winnerList = null

  res.parentTourneyDetails = []

  if (data.parentTournamentDetails) {
    res.parentTourneyDetails.push({
      tourneyPlayerCount: this.parseInt(data.parentTournamentDetails.tournamentPlayerCount),
      tourneyWinAmount: this.parseFloat(data.parentTournamentDetails.tournamentWinAmount),
      tourneyStatus: this.parseInt(data.parentTournamentDetails.tournamentStatus),
      buyIn: this.parseInt(data.parentTournamentDetails.buyIn),
      entryFee: this.parseFloat(data.parentTournamentDetails.entryFee),
      tourneyName: this.parseString(data.parentTournamentDetails.tournamentName),
      tourneyStartTime: this.parseString(data.parentTournamentDetails.tournamentStartTime),
      serverURL: this.parseString(data.parentTournamentDetails.serverURL),
      serverId: this.parseInt(data.parentTournamentDetails.serverId),
      tourneyId: this.parseInt(data.parentTournamentDetails.id),
    })
  }

  res.isUserRegistered = data.isRegisteredUser === 'true'
  this.emit('mainTourneyDetailsResponse', res)
}

async function getDetails(this: TourneyConnector, tournamentId, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'TournamentDetailsRequest', {
      tournamentId: tournamentId,
      gameType: gameType,
      userId: session.USER_ID,
      sessionId: session.SESSION_ID,
    }
  )

  processMainTourneyDetails.call(this, response.classObj)
  // this.emit('mainTourneyDetailsResponse', MainTourneyDetailsResponseHandler(response.classObj))
}

export default {
  requestMethod: getDetails,
  responseHandlers: [{
    triggerAction: 'TournamentDetailsResponse',
    processMethod: processMainTourneyDetails,
  }]
}
