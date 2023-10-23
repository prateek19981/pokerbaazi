import { TableConnector } from '@services'
import { groupByAmountRankClubbing } from '@utils'

function processMainTourneyDetails(this: TableConnector, response: any) {
  const source = response.classObj
  const data = {
    tourneyDetails: { } as any,
    prizeList: [],
    winnerList: [],
    playerEntriesList: [],
    tableList: [],
    isAddOnAvailable: false,
    gameLevel: 0,
    clubbedPrizeList: []
  }

  const result = { data: { }, success: true }

  if (source.tournamentWinnerList) {
    data.winnerList = source.tournamentWinnerList.map(winner => {
      const prizeAmount = this.parseFloat(winner.prizeDetails?.split(' ')[0])
      return ({
        rank: this.parseInt(winner.rank),
        userName: this.parseString(winner.userName),
        userId: this.parseInt(winner.userId),
        amount: prizeAmount,
        dealDone: this.parseBool(winner.dealMakingAccepted),
        isPrizeTicket: prizeAmount === 0 || (source.details?.prizeCoinType === 8 && source.parentTournamentDetails && prizeAmount === 1),
        winPercent: this.parseFloat((prizeAmount / this.parseFloat(source?.details?.tournmentPrize)) * 100)
      })
    })
  }
  if (source.tournamentPriceList) {
    data.prizeList = source.tournamentPriceList.map(prize => {
      const prizeAmount = this.parseFloat(prize.value?.split(' ')[0])
      return ({
        amount: prizeAmount,
        rank: this.parseString(prize.lable),
        isPrizeTicket: isNaN(+prizeAmount) || ((prize.value || '').toLowerCase()).includes('ticket'),
        winPercent: this.parseFloat((prizeAmount / source.details.tournmentPrize) * 100)
      })
    })
    data.clubbedPrizeList = groupByAmountRankClubbing(data.prizeList)
  }

  if (source.tournamentPlayerList) {
    data.playerEntriesList = source.tournamentPlayerList.map(ele => ({
      rank: this.parseInt(ele.rank),
      walletAmount: this.parseFloat(ele.walletAmount),
      userName: this.parseString(ele.userName),
      bountyAmount: parseFloat(ele.bountyAmount),
      status: parseInt(ele.status),
      userId: this.parseInt(ele.userId),
    }))
  }

  const rankRatio = source.playerRank ? (this.parseString(source.playerRank || '-') + '/' + this.parseString(source?.details?.activeTournamentPlayersCount || '-')) : '-'

  const userInfo = source.tournamentPlayerList ? source.tournamentPlayerList.filter((user) => this.parseString(user.userName) === this.parseString(source.userName)) : []
  const playersEliminated = this.parseInt(userInfo[0]?.bountyCount) || 0
  const bountyCollected = this.parseFloat(userInfo[0]?.earnedBountyAmount) || 0

  const mainTourneyDetails: any = source.details

  if (mainTourneyDetails) {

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
      isTourneyOnBreak: this.parseInt(mainTourneyDetails.isBreak) > 0,
      paidPlayers: this.parseInt(source.tournamentPriceList?.length || 0),
      rank: rankRatio,
      remainingPlayers: source?.details?.activeTournamentPlayersCount || 0,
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
      tournamentUsers: Object.values(el.tournamentUsers),
    }))
  }

  data.isAddOnAvailable = this.parseBool(mainTourneyDetails.addonAvailable)
  data.gameLevel = this.parseInt(mainTourneyDetails.level)

  result.data = data
  result.success = true

  return result
}

async function getTourneyDetails(this: TableConnector, tourneyId: number, gameType: number) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  try {
    const response: any = await this.emitAsync(
      'TournamentDetailsRequest', {
        tournamentId: tourneyId,
        gameType,
        userId: session.USER_ID,
        sessionId: session.SESSION_ID
      }
    )

    return processMainTourneyDetails.call(this, response)
  } catch {
    return { success: false }
  }
}

export default {
  requestMethod: getTourneyDetails,
}
