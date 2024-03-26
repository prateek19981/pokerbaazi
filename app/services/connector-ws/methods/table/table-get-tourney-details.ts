import { TableConnector } from '@services'
import { groupByAmountRankClubbing } from '@utils'

function getUserEntriesList(this: TableConnector, tournamentPlayerList: any[], userTableMapping: any) {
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

  const rankRatio = source.playerRank ? (this.parseString(source.playerRank || '-') + '/' + this.parseString(source?.details?.activeTournamentPlayersCount || '-')) : '-'

  const userInfo = source.tournamentPlayerList?.find((user) => this.parseString(user.userName) === this.parseString(source.userName))
  const playersEliminated = this.parseInt(userInfo?.bountyCount) || 0
  const bountyCollected = this.parseFloat(userInfo?.earnedBountyAmount) || 0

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
      remainingPlayers: 0,
      firstPrize: '-',
      nextPrize: '-',
      playersEliminated,
      bountyCollected,
      tourneyStatus
    }

    if (mainTourneyDetails.nextLevelIn) {
      data.tourneyDetails.nextLevelIn = this.parseInt(mainTourneyDetails.nextLevelIn)
    }

  }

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

  if (source.tournamentPlayerList) {
    data.playerEntriesList = getUserEntriesList.call(this, source.tournamentPlayerList, userTableMapping)
    data.tourneyDetails.remainingPlayers = data.playerEntriesList.filter(player => player.status && player.walletAmount).length
  }

  data.prizeList.forEach((prize) => {
    if (prize.rank === '1') data.tourneyDetails.firstPrize = prize.amount
    if (data.tourneyDetails.remainingPlayers > 0 && parseInt(prize.rank) <= data.tourneyDetails.remainingPlayers) data.tourneyDetails.nextPrize = prize.amount
  })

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
