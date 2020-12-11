import { TableConnector } from '@services'

/**
 * @param type = Type of tournament
 * observe = 0, register = 1, unRegister = 2, noChips = 3, joinNow = 4, noTickets = 5, lateReg = 6,
 * @param coinType = Type of coin
 * @param isLateReg = Late registration available or not
 * @param status = Status of tournament
 */

// function getTourneyStatus(this: TableConnector, type, coinType, isLateReg, status, joinNow) {
//   if (status === 5 || status === 6) return 0
//
//   if (type === 1 && status === 8) {
//     return 8
//   } else if (type === 1) {
//     return type
//   } else if (type === 3) {
//     if (coinType === 8) return 5
//     else return 6
//   } else if (type === 4) {
//     if (joinNow) {
//       if (isLateReg === 1) return 11
//       return type
//     }
//     return 0
//   } else if (type === 0) {
//     return 9
//   } else if (type === 2) return type
//   else return 0
// }

function processMainTourneyDetails(this: TableConnector, response: any) {
  const source = response.classObj
  const data = {
    tourneyDetails: { } as any,
    prizeList: [],
    playerEntriesList: [],
    tableList: [],
    winnerList: []
  }

  if (source.tournamentPriceList) {
    data.prizeList = source.tournamentPriceList.map(ele => ({
      label: this.parseString(ele.lable),
      visible: this.parseString(ele.visible) === 'true',
      value: this.parseString(ele.value),
    }))
  }

  if (source.tournamentPlayerList) {
    data.playerEntriesList = source.tournamentPlayerList.map(ele => ({
      rank: this.parseInt(ele.rank),
      walletAmount: this.parseFloat(ele.walletAmount),
      userName: this.parseString(ele.userName),
      bountyAmount: parseFloat(ele.bountyAmount),
      status: parseInt(ele.status)
    }))
  }

  const rank = source.tournamentPlayerList ? (source.tournamentPlayerList.find(user => this.parseString(user.userName) === this.parseString(source.userName))?.rank || 0) : 0
  const rankRatio = (rank && Object.keys(source.tournamentPlayerList || { }).length) ? this.parseString(rank + '/' + Object.keys(source.tournamentPlayerList || { }).length) : '-'

  const userInfo = source.tournamentPlayerList ? source.tournamentPlayerList.filter((user) => this.parseString(user.userName) === this.parseString(source.userName)) : []
  const playersEliminated = this.parseInt(userInfo[0]?.bountyCount) || 0
  const bountyCollected = this.parseFloat(userInfo[0]?.earnedBountyAmount) || 0

  const mainTourneyDetails: any = source.details

  if (mainTourneyDetails) {

    // const tourneyStatus = getTourneyStatus.call(
    //   this,
    //   source.registerType,
    //   mainTourneyDetails.tournmentCoinType,
    //   source.lateRegAvailable,
    //   mainTourneyDetails.tournmentStatus,
    //   source.joinNow
    // )

    const tourneyStatus = this.parseInt(mainTourneyDetails.tournmentStatus)

    data.tourneyDetails = {
      prizeAmount: this.parseFloat(mainTourneyDetails.tournmentPrize),
      reEntries: this.parseInt(mainTourneyDetails.tournmentRebuyInCount),
      status: this.parseInt(mainTourneyDetails.tournmentStatus),
      averageStake: this.parseInt(mainTourneyDetails.averageStake),
      breakIn: this.parseInt(mainTourneyDetails.nextBreak),
      currentLevel: this.parseString(mainTourneyDetails.currentLevel),
      lateRegEndTime: this.parseString(mainTourneyDetails.lateRegEndTime),
      regButtonType: this.parseInt(mainTourneyDetails.tournmentRegButtonType),
      smallestStake: this.parseInt(mainTourneyDetails.smallestStake),
      largestStake: this.parseInt(mainTourneyDetails.largestStake),
      nextLevel: this.parseString(mainTourneyDetails.nextLevel),
      entrants: this.parseInt(mainTourneyDetails.tournmentRegPlayerCount),
      tourneyName: this.parseString(mainTourneyDetails.tournmentName),
      isBounty: this.parseInt(mainTourneyDetails.bountyTournament) > 0,
      lateRegAvailable: this.parseBool(source.lateRegAvailable),
      addOnCount: this.parseInt(mainTourneyDetails.tournmentAddOnCount),
      paidPlayers: this.parseInt(source.tournamentPriceList?.length || 0),
      rank: rankRatio,
      playersEliminated,
      bountyCollected,
      tourneyStatus
    }

    if (mainTourneyDetails.nextLevelIn) {
      data.tourneyDetails.nextLevelIn = this.parseInt(mainTourneyDetails.nextLevelIn)
    }

  }

  if (source.tournamentTablesList) {
    data.tableList = source.tournamentTablesList.map(el => ({
      playerCount: this.parseInt(el.currentPlayersCount),
      status: this.parseInt(el.status),
      maxStake: this.parseInt(el.largestStake),
      minStake: this.parseInt(el.smallestStake),
      tourneyId: this.parseInt(el.tournamentId),
      tableId: this.parseInt(el.tableId),
      tableName: this.parseString(el.tableName),
    }))
  }

  const winnerList = source.tournamentWinnerList

  if (winnerList) {
    data.winnerList = winnerList.map(winner => ({
      rank: this.parseInt(winner.rank),
      playerName: this.parseString(winner.userName),
      winAmount: this.parseFloat(winner.prizeDetails)
    }))
  } else {
    data.winnerList = null
  }

  return { gameMiniTourney: data }
}

async function getTourneyDetails(this: TableConnector, tourneyId, gameType) {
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

  return processMainTourneyDetails.call(this, response)
}

export default {
  requestMethod: getTourneyDetails,
  // responseHandlers: [{
  //   triggerAction: 'TournamentDetailsResponse',
  //   processMethod: processMainTourneyDetails
  // }]
}
