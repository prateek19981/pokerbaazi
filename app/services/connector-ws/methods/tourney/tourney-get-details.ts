import { TourneyConnector } from '../../connector'

/**
 * @param type = Type of tournament
 * observe = 0, register = 1, unRegister = 2, noChips = 3, joinNow = 4, noTickets = 5, lateReg = 6,
 * @param coinType = Type of coin
 * @param isLateReg = Late registration available or not
 * @param status = Status of tournament
 */

function getTourneyStatus(this: TourneyConnector, type: number, coinType: number, isLateReg: boolean, status: number, joinNow: number, isUserRegistered: boolean) {
  if (status === 5 || status === 6) {
    return 0
  }

  if (type === 2) {
    return type
  }
  // else if (isUserRegistered && isLateReg) {
  //   return 0
  // }

  else if (type === 1 && status === 8 && !isUserRegistered) {
    return 8
  }

  else if (type === 1) {
    return type
  }

  else if (type === 3) {
    if (coinType === 8) {
      return 5
    }
    else {
      return 6
    }
  }

  else if (type === 4) {
    if (joinNow) {
      if (isLateReg) {
        return 11
      }
      return type
    }
    return 0
  }

  else if (type === 0 && status === 3) {
    return 9
  }

  else if (type === 0 && status === 0) {
    return 3
  }

  else {
    return 0
  }
}

function getBuyInBreakUp(this: TourneyConnector, buyIn: number, entryFee: number, bountyAmt: number, bountyFee: number, bountyPercentage: number, isBounty: boolean, isProgressiveBounty: boolean) {
  const result = [{ type: 'Buy-in', value: buyIn }, { type: 'Entry Fee', value: entryFee }]
  const bountyInfoArr = [{ type: 'Bounty Amount', value: bountyAmt }, { type: 'Bounty Fee', value: bountyFee }]
  if (isProgressiveBounty) {
    result.push(...bountyInfoArr, { type: 'Bounty %', value: bountyPercentage })
  } else if (isBounty) {
    result.push(...bountyInfoArr)
  }
  return result
}

function processMainTourneyDetails(this: TourneyConnector, response: any) {
  const source = response.classObj
  const data: any = { }

  data.prizeList = source.tournamentPriceList.map(ele => ({
    label: this.parseString(ele.lable),
    visible: this.parseString(ele.visible) === 'true',
    value: this.parseString(ele.value)
  }))

  data.playerEntriesList = source.tournamentPlayerList.map(ele => ({
    rank: this.parseInt(ele.rank),
    walletAmount: this.parseFloat(ele.walletAmount),
    userName: this.parseString(ele.userName),
    bountyAmount: parseFloat(ele.bountyAmount),
    status: parseInt(ele.status)
  }))

  const mainTourneyDetails: any = source.details

  const isBounty = this.parseBool(this.parseInt(mainTourneyDetails.bountyTournament))
  const isProgressiveBounty = this.parseInt(mainTourneyDetails.bountyTournament) === 2

  data.description = this.parseString(mainTourneyDetails.tournmentDesc)
  data.prizeAmount = this.parseFloat(mainTourneyDetails.tournmentPrize)
  data.reEntries = this.parseInt(mainTourneyDetails.tournmentRebuyInCount)
  data.status = this.parseInt(mainTourneyDetails.tournmentStatus)
  data.startingStake = this.parseInt(mainTourneyDetails.startingStake)
  data.averageStake = this.parseInt(mainTourneyDetails.averageStake)
  data.breakIn = this.parseInt(mainTourneyDetails.nextBreak)
  data.currentLevel = this.parseString(mainTourneyDetails.currentLevel)
  data.lateRegEndTime = this.parseString(mainTourneyDetails.lateRegEndTime)
  data.regButtonType = this.parseInt(mainTourneyDetails.tournmentRegButtonType)
  data.regStartTime = this.parseString(mainTourneyDetails.regStartTime)
  data.tourneyStartTime = this.parseString(mainTourneyDetails.tournmentStartTime)
  data.lateRegEndLevel = this.parseInt(mainTourneyDetails.lateRegEndLevel)
  data.smallestStake = this.parseInt(mainTourneyDetails.smallestStake)
  data.largestStake = this.parseInt(mainTourneyDetails.largestStake)
  data.nextLevel = this.parseInt(mainTourneyDetails.nextLevel)
  data.entrants = this.parseInt(mainTourneyDetails.tournmentRegPlayerCount)
  data.tourneyName = this.parseString(mainTourneyDetails.tournmentName)
  data.isBounty = isBounty
  data.addOnCount = this.parseInt(mainTourneyDetails.tournmentAddOnCount)
  data.lateRegAvailable = this.parseBool(source.lateRegAvailable)
  data.isUserRegistered = this.parseInt(source.registerType) === 2

  data.buyIn = this.parseInt(mainTourneyDetails.tournmentBuyIn) + this.parseInt(mainTourneyDetails.tournmentEntryFee) + this.parseInt(mainTourneyDetails.tournmentBountyAmount) + this.parseInt(mainTourneyDetails.tournmentBountyEntryFee)
  data.buyInDetails = getBuyInBreakUp.call(
    this,
    this.parseInt(source.details.tournmentBuyIn),
    this.parseInt(source.details.tournmentEntryFee),
    this.parseInt(source.details.tournmentBountyAmount),
    this.parseInt(source.details.tournmentBountyEntryFee),
    this.parseFloat(source.details.tournamentProgressivePercentage),
    isBounty,
    isProgressiveBounty
  )
  // data.buyInDetails = {
  //   buyIn: this.parseInt(mainTourneyDetails.tournmentBuyIn),
  //   entryFee: this.parseInt(mainTourneyDetails.tournmentEntryFee),
  //   bountyAmount: isBounty ? this.parseInt(mainTourneyDetails.tournmentBountyAmount) : null,
  //   bountyFee: isBounty ? this.parseInt(mainTourneyDetails.tournmentBountyEntryFee) : null,
  //   bountyPercent: isProgressiveBounty ? this.parseInt(mainTourneyDetails.tournamentProgressivePercentage) : null
  // }

  data.tourneyStatus = getTourneyStatus.call(
    this,
    this.parseInt(source.registerType),
    this.parseInt(mainTourneyDetails.tournmentCoinType),
    this.parseBool(source.lateRegAvailable),
    this.parseInt(mainTourneyDetails.tournmentStatus),
    this.parseBool(source.joinNow),
    data.isUserRegistered
  )

  mainTourneyDetails.nextLevelIn && (data.nextLevelIn = this.parseInt(mainTourneyDetails.nextLevelIn))

  source.tournamentTablesList &&
    (data.tableList = source.tournamentTablesList.map(el => ({
      playerCount: this.parseInt(el.currentPlayersCount),
      status: this.parseInt(el.status),
      maxStake: this.parseInt(el.largestStake),
      minStake: this.parseInt(el.smallestStake),
      tourneyId: this.parseInt(el.tournamentId),
      tableId: this.parseInt(el.tableId),
      tableName: this.parseString(el.tableName)
    })))

  if (source.childTournamentDetails) {
    data.satelliteTourneyList = source.childTournamentDetails.map(ele => ({
      tourneyPlayerCount: this.parseInt(ele.tournamentPlayerCount),
      tourneyWinAmount: this.parseFloat(ele.tournamentWinAmount),
      tourneyStatus: this.parseInt(ele.tournamentStatus),
      buyIn: this.parseInt(ele.buyIn),
      entryFee: this.parseFloat(ele.entryFee),
      tourneyName: this.parseString(ele.tournamentName),
      tourneyStartTime: this.parseInt(ele.tournamentStartTime),
      serverUrl: this.parseString(ele.serverURL),
      serverId: this.parseInt(ele.serverId),
      tourneyId: this.parseInt(ele.id)
    }))

    data.satelliteTourneyCount = this.parseInt(source.childTournamentDetails.length)

  } else {
    data.satelliteTourneyList = []
  }

  const winnerList = source.tournamentWinnerList

  if (winnerList) {
    data.winnerList = winnerList.map(ele => ({
      rank: this.parseInt(ele.rank),
      playerName: this.parseString(ele.userName),
      winAmount: this.parseFloat(ele.prizeDetails)
    }))
  } else data.winnerList = null

  data.parentTourneyDetails = []

  if (source.parentTournamentDetails) {
    data.parentTourneyDetails.push({
      tourneyPlayerCount: this.parseInt(source.parentTournamentDetails.tournamentPlayerCount),
      tourneyWinAmount: this.parseFloat(source.parentTournamentDetails.tournamentWinAmount),
      tourneyStatus: this.parseInt(source.parentTournamentDetails.tournamentStatus),
      buyIn: this.parseInt(source.parentTournamentDetails.buyIn),
      entryFee: this.parseFloat(source.parentTournamentDetails.entryFee),
      tourneyName: this.parseString(source.parentTournamentDetails.tournamentName),
      tourneyStartTime: this.parseInt(source.parentTournamentDetails.tournamentStartTime),
      serverUrl: this.parseString(source.parentTournamentDetails.serverURL),
      serverId: this.parseInt(source.parentTournamentDetails.serverId),
      tourneyId: this.parseInt(source.parentTournamentDetails.id)
    })
  }

  data.timestamp = source.timestamp

  this.fireDataEvent('tourney-main-tourney-details', data)
}

async function getDetails(this: TourneyConnector, tourneyId, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'TournamentDetailsRequest', {
      tournamentId: tourneyId,
      gameType: gameType,
      userId: session.USER_ID,
      sessionId: session.SESSION_ID
    }
  )

  processMainTourneyDetails.call(this, response)
}

export default {
  requestMethod: getDetails,
  responseHandlers: [{
    triggerAction: 'TournamentDetailsResponse',
    processMethod: processMainTourneyDetails
  }]
}
