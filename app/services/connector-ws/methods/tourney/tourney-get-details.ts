import { TourneyConnector } from '../../connector'
import { groupByAmountRankClubbing } from '@utils'

function getUserEntriesList(this: TourneyConnector, tournamentPlayerList: any[], userTableMapping: any) {
  const result = []
  tournamentPlayerList?.forEach((entry) => {
    result.push({
      rank: this.parseInt(entry.rank),
      walletAmount: this.parseFloat(entry.walletAmount),
      userName: this.parseString(entry.userName),
      bountyAmount: parseFloat(entry.bountyAmount),
      status: parseInt(entry.status),
      userId: this.parseInt(entry.userId),
      tableId: userTableMapping[entry.userId] || 0
    })
  })
  return result
}

function processMainTourneyDetails(this: TourneyConnector, response: any) {
  const source = response.classObj
  const data: any = { }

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

  data.tourneyStatus = this.parseInt(source.userButtonStatus.id)
  data.dealMakingContinue = this.parseBool(source.dealMakingContinue)
  data.dealMakingEnabled = this.parseBool(source.dealMakingEnabled)
  data.dealDone = this.parseBool(source.dealMakingProcessed)
  data.isBonusChipsAllowed = this.parseBool(1)

  const mainTourneyDetails: any = source.details

  if (mainTourneyDetails) {

    data.isFinalDay = this.parseBool(source.childTournamentDetails) && !this.parseBool(source.parentTournamentDetails) && this.parseBool(mainTourneyDetails.multiDay)

    data.isOffline = this.parseBool(this.parseInt(mainTourneyDetails.BPT) || 0) || false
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
    data.tourneyEndTime = this.parseString(mainTourneyDetails.tournmentEndTime)
    data.lateRegEndLevel = this.parseInt(mainTourneyDetails.lateRegEndLevel)
    data.smallestStake = this.parseInt(mainTourneyDetails.smallestStake)
    data.largestStake = this.parseInt(mainTourneyDetails.largestStake)
    data.nextLevel = this.parseInt(mainTourneyDetails.nextLevel)
    data.entrants = this.parseInt(mainTourneyDetails.tournmentRegPlayerCount)
    data.tourneyName = this.parseString(mainTourneyDetails.tournmentName)
    data.isBounty = this.parseBool(this.parseInt(mainTourneyDetails.bountyTournament))
    data.addOnCount = this.parseInt(mainTourneyDetails.tournmentAddOnCount)
    data.tourneyCoinType = this.parseInt(mainTourneyDetails.tournmentCoinType)
    data.isEntryTicket = this.parseBool(this.parseInt(mainTourneyDetails.tournmentCoinType) === 8)
    data.tourneyMaxEntries = this.parseInt(mainTourneyDetails.tournmentMaxEntries)
    data.firstRankPrize = this.parseInt(mainTourneyDetails.firstPrizeAmount)
    data.isPrizeTicket = this.parseBool(this.parseInt(mainTourneyDetails.prizeCoinType) === 8)
    data.prizeTicketsCount = this.parseBool(this.parseInt(mainTourneyDetails.gtdTickets))
    data.tournamentMinPlayers = this.parseInt(mainTourneyDetails.tournamentMinPlayers)
    data.isBonusChipsAllowed = this.parseBool(mainTourneyDetails.promoBalanceAllowed)
    data.remainingPlayers = source.tournamentPlayerList.filter(entry => (parseInt(entry.status) === 1))?.length || 0
    data.isTourneyOnBreak = this.parseInt(mainTourneyDetails.isBreak) > 0

    data.buyIn = this.parseInt(mainTourneyDetails.tournmentBuyIn) + this.parseInt(mainTourneyDetails.tournmentEntryFee) + this.parseInt(mainTourneyDetails.tournmentBountyAmount) + this.parseInt(mainTourneyDetails.tournmentBountyEntryFee)
    data.buyInDetails = getBuyInBreakUp.call(
      this,
      this.parseInt(mainTourneyDetails.tournmentBuyIn),
      this.parseInt(mainTourneyDetails.tournmentEntryFee),
      this.parseInt(mainTourneyDetails.tournmentBountyAmount),
      this.parseInt(mainTourneyDetails.tournmentBountyEntryFee),
      this.parseFloat(mainTourneyDetails.tournamentProgressivePercentage),
      this.parseBool(this.parseInt(mainTourneyDetails.bountyTournament)),
      this.parseInt(mainTourneyDetails.bountyTournament) === 2
    )

    mainTourneyDetails.nextLevelIn && (data.nextLevelIn = this.parseInt(mainTourneyDetails.nextLevelIn))
  }

  data.lateRegAvailable = this.parseBool(source.lateRegAvailable)
  data.isUserRegistered = this.parseInt(source.registerType) === 2
  data.ticketAvailable = this.parseBool(source.ticketAvailable)

  const userTableMapping = {}

  if (source.tournamentTablesList) {
    data.tableList = source.tournamentTablesList.map((table) => {
      Object.values(table.tournamentUsers).forEach((user) => {
        userTableMapping[user.userId] = table.tableId
      })
      return {
        playerCount: this.parseInt(table.currentPlayersCount),
        status: this.parseInt(table.status),
        maxStake: this.parseInt(table.largestStake),
        minStake: this.parseInt(table.smallestStake),
        tourneyId: this.parseInt(table.tournamentId),
        tableId: this.parseInt(table.tableId),
        tableName: this.parseString(table.tableName)
      }
    })
  }

  data.playerEntriesList = getUserEntriesList.call(this, source.tournamentPlayerList, userTableMapping)

  if (source.childTournamentDetails) {
    data.satelliteTourneyList = source.childTournamentDetails.map(childTourney => ({
      playerCount: this.parseInt(childTourney.tournamentPlayerCount),
      winAmount: this.parseFloat(childTourney.tournamentWinAmount),
      status: this.parseInt(childTourney.tournamentStatus),
      buyIn: this.parseInt(childTourney.buyIn) + this.parseFloat(childTourney.entryFee),
      entryFee: this.parseFloat(childTourney.entryFee),
      tourneyName: this.parseString(childTourney.tournamentName),
      startTime: this.parseInt(childTourney.tournamentStartTime),
      serverUrl: this.parseString(childTourney.serverURL),
      serverId: this.parseInt(childTourney.serverId),
      tourneyId: this.parseInt(childTourney.id)
    }))

    data.satelliteTourneyCount = this.parseInt(source.childTournamentDetails.length)

  } else {
    data.satelliteTourneyList = []
  }

  data.parentTourneyDetails = []

  if (source.parentTournamentDetails) {
    data.parentTourneyDetails.push({
      playerCount: this.parseInt(source.parentTournamentDetails.tournamentPlayerCount),
      winAmount: this.parseFloat(source.parentTournamentDetails.tournamentWinAmount),
      status: this.parseInt(source.parentTournamentDetails.tournamentStatus),
      buyIn: this.parseInt(source.parentTournamentDetails.buyIn),
      entryFee: this.parseFloat(source.parentTournamentDetails.entryFee),
      tourneyName: this.parseString(source.parentTournamentDetails.tournamentName),
      startTime: this.parseInt(source.parentTournamentDetails.tournamentStartTime),
      serverUrl: this.parseString(source.parentTournamentDetails.serverURL),
      serverId: this.parseInt(source.parentTournamentDetails.serverId),
      tourneyId: this.parseInt(source.parentTournamentDetails.id)
    })
  }

  if (source.tournamentWinnerList) {
    data.winnerList = source.tournamentWinnerList.map(winner => {
      const prizeAmount = this.parseFloat(winner.prizeDetails?.split(' ')[0])
      return ({
        rank: this.parseInt(winner.rank),
        userName: this.parseString(winner.userName),
        userId: this.parseInt(winner.userId),
        amount: prizeAmount,
        dealDone: this.parseBool(winner.dealMakingAccepted),
        isPrizeTicket: prizeAmount === 0 || (data.parentTourneyDetails?.length && prizeAmount === 1),
        winPercent: this.parseFloat((prizeAmount / data.prizeAmount) * 100)
      })
    })
  } if (source.tournamentPriceList) {
    data.prizeList = source.tournamentPriceList.map(prize => {
      const prizeAmount = this.parseFloat(prize.value?.split(' ')[0])
      return ({
        amount: prizeAmount,
        rank: this.parseString(prize.lable),
        isPrizeTicket: prizeAmount === 0 || (data.parentTourneyDetails?.length && prizeAmount === 1),
        winPercent: this.parseFloat((prizeAmount / data.prizeAmount) * 100)
      })
    })
    data.clubbedPrizeList = groupByAmountRankClubbing(data.prizeList)
  }

  data.success = true
  data.timestamp = source.timestamp

  this.fireDataEvent('tourney-main-tourney-details', data)
}

async function getTourneyDetails(this: TourneyConnector, tournamentId) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  try {
    const response: any = await this.emitAsync(
      'TournamentDetailsRequest', {
        tournamentId,
        userId: session.USER_ID,
        sessionId: session.SESSION_ID
      }
    )

    processMainTourneyDetails.call(this, response)
  } catch {

    const result = { success: false }
    this.fireDataEvent('tourney-main-tourney-details', result)

  }

}

export default {
  requestMethod: getTourneyDetails,
  responseHandlers: [{
    triggerAction: 'TournamentDetailsResponse',
    processMethod: processMainTourneyDetails
  }]
}
