import { TourneyConnector } from '../../connector'

/**
 *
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

function MainTourneyDetailsResponseHandler(this: TourneyConnector, data) {
  if (!data) return {}
  const res: any = {}

  res.prizeList = data.tournamentPriceList.map(ele => ({
    label: ele.lable,
    visible: ele.visible === 'true',
    value: String(ele.value),
  }))

  res.playerEntriesList = data.tournamentPlayerList.map(ele => ({
    rank: ele.rank,
    walletAmount: ele.walletAmount,
    userName: ele.userName,
    bountyAmount: parseFloat(ele.bountyAmount),
    status: parseInt(ele.status),
  }))

  const MainTourneyDetails: any = data.details

  res.description = MainTourneyDetails.tournmentDesc
  res.prizeAmount = MainTourneyDetails.tournmentPrize
  res.reEntries = MainTourneyDetails.tournmentRebuyInCount
  res.status = MainTourneyDetails.tournmentStatus
  res.buyIn = this.parseInt(MainTourneyDetails.tournmentBuyIn)
  res.startingStake = this.parseInt(MainTourneyDetails.startingStake)
  res.averageStake = this.parseInt(MainTourneyDetails.averageStake)
  res.breakIn = this.parseInt(MainTourneyDetails.nextBreak)
  res.currentLevel = MainTourneyDetails.currentLevel
  res.lateRegEndTime = MainTourneyDetails.lateRegEndTime
  res.regButtonType = this.parseInt(MainTourneyDetails.tournmentRegButtonType)
  res.regStartTime = MainTourneyDetails.regStartTime
  res.tourneyStartTime = MainTourneyDetails.tournmentStartTime
  res.lateRegEndLevel = MainTourneyDetails.lateRegEndLevel
  res.tourneyStatus = getTourneyStatus.call(this, data.registerType, MainTourneyDetails.tournmentCoinType, data.lateRegAvailable, MainTourneyDetails.tournmentStatus, data.joinNow)
  res.smallestStake = this.parseInt(MainTourneyDetails.smallestStake)
  res.largestStake = this.parseInt(MainTourneyDetails.largestStake)
  res.nextLevel = MainTourneyDetails.nextLevel
  res.entrants = MainTourneyDetails.tournmentRegPlayerCount
  res.tourneyName = MainTourneyDetails.tournmentName
  res.isBounty = !!this.parseInt(MainTourneyDetails.bountyTournament)
  res.lateRegAvailable = data.lateRegAvailable

  MainTourneyDetails.nextLevelIn && (res.nextLevelIn = MainTourneyDetails.nextLevelIn)

  data.tournamentTablesList &&
  (res.tableList = data.tournamentTablesList.map(el => ({
    playerCount: el.currentPlayersCount,
    status: el.status,
    maxStake: el.largestStake,
    minStake: el.smallestStake,
    tournamentId: el.tournamentId,
    tableId: el.tableId,
    tableName: el.tableName,
  })))

  if (data.childTournamentDetails) {
    res.satelliteTourneyList = data.childTournamentDetails.map(ele => ({
      tourneyPlayerCount: ele.tournamentPlayerCount,
      tourneyWinAmount: ele.tournamentWinAmount,
      tourneyStatus: ele.tournamentStatus,
      buyIn: ele.buyIn,
      entryFee: ele.entryFee,
      tourneyName: ele.tournamentName,
      tourneyStartTime: ele.tournamentStartTime,
      serverURL: ele.serverURL,
      serverId: ele.serverId,
      tourneyId: ele.id,
    }))
    res.satelliteTourneyCount = data.childTournamentDetails.length
  } else res.satelliteTourneyList = []

  const winnerList = data.tournamentWinnerList

  if (winnerList) {
    res.winnerList = winnerList.map(ele => ({
      rank: ele.rank,
      playerName: ele.userName,
      winAmount: ele.prizeDetails,
    }))
  } else res.winnerList = null

  res.parentTourneyDetails = []

  if (data.parentTournamentDetails) {
    res.parentTourneyDetails.push({
      tourneyPlayerCount: data.parentTournamentDetails.tournamentPlayerCount,
      tourneyWinAmount: data.parentTournamentDetails.tournamentWinAmount,
      tourneyStatus: data.parentTournamentDetails.tournamentStatus,
      buyIn: data.parentTournamentDetails.buyIn,
      entryFee: data.parentTournamentDetails.entryFee,
      tourneyName: data.parentTournamentDetails.tournamentName,
      tourneyStartTime: data.parentTournamentDetails.tournamentStartTime,
      serverURL: data.parentTournamentDetails.serverURL,
      serverId: data.parentTournamentDetails.serverId,
      tourneyId: data.parentTournamentDetails.id,
    })
  }

  res.isUserRegistered = data.isRegisteredUser === 'true'

  return res
}

async function getDetails(this: TourneyConnector, tournamentId, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response = await this._socket.emitAsync(
    'TournamentDetailsRequest', {
      tournamentId: tournamentId,
      gameType: gameType,
      userId: session.USER_ID,
      sessionId: session.SESSION_ID,
    }
  )

  // return MainTourneyDetailsResponseHandler(response.classObj)
  // this.emit('mainTourneyDetailsResponse', MainTourneyDetailsResponseHandler(response.classObj))
}

export default {
  requestMethod: getDetails,
  responseHandlers: [{
    triggerAction: 'TournamentDetailsResponse',
    mobxEventName: 'mainTourneyDetailsResponse',
    processMethod: MainTourneyDetailsResponseHandler,
  }]
}
