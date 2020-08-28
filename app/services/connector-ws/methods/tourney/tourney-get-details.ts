import { TourneyConnector } from '../../connector'

function MainTourneyDetailsResponseHandler(response) {
  if (!response) return {}
  const res: any = {}
  const data = response.classObj
  res.prizeList = data.tournamentPriceList.map(ele => ({
    label: ele.lable,
    visible: ele.visible === 'true',
    value: String(ele.value),
  }))

  res.playerEntriesList = data.tournamentPlayerList.map(ele => ({
    rank: ele.rank,
    walletAmount: ele.walletAmount,
    userName: ele.userName,
    bountyAmount: ele.bountyAmount,
  }))

  const MainTourneyDetails: any = data.details

  res.description = MainTourneyDetails.tournmentDesc
  res.prizeAmount = MainTourneyDetails.tournmentPrize
  res.reEntries = MainTourneyDetails.tournmentRebuyInCount
  res.status = MainTourneyDetails.tournmentStatus
  res.buyIn = +MainTourneyDetails.tournmentBuyIn
  res.startingStake = +MainTourneyDetails.startingStake
  res.averageStake = +MainTourneyDetails.averageStake
  res.breakIn = +MainTourneyDetails.nextBreak
  res.currentLevel = MainTourneyDetails.currentLevel
  res.lateRegEndTime = MainTourneyDetails.lateRegEndTime
  res.regButtonType = +MainTourneyDetails.tournmentRegButtonType
  res.regStartTime = MainTourneyDetails.regStartTime
  res.tourneyStartTime = MainTourneyDetails.tournmentStartTime
  res.lateRegEndLevel = MainTourneyDetails.lateRegEndLevel
  res.tourneyStatus = MainTourneyDetails.tournmentStatus
  res.smallestStake = +MainTourneyDetails.smallestStake
  res.largestStake = +MainTourneyDetails.largestStake
  res.nextLevel = MainTourneyDetails.nextLevel
  res.entrants = MainTourneyDetails.tournmentRegPlayerCount
  res.tourneyName = MainTourneyDetails.tournmentName
  res.isBounty = !!Number(MainTourneyDetails.bountyTournament)

  MainTourneyDetails.nextLevelIn && (res.nextLevelIn = MainTourneyDetails.nextLevelIn)

  const tableList = data.tournamentTablesList

  tableList &&
    (res.tableList = tableList.map(el => ({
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

async function getDetails(this: TourneyConnector, tournamentId, serverId, gameType) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const request = {
    type: 'TournamentDetailsRequest',
    classObj: {
      tournamentId: tournamentId,
      gameType: gameType,
      userId: session.USER_ID,
      sessionId: session.SESSION_ID,
    },
  }
  try {
    const response = await this._socket.emitAsync('request', request)
    this.emit('MainTourneyDetailsResponse', MainTourneyDetailsResponseHandler(response))
  } catch (err) {
    console.error('Error at getDetails: ', err)
    return err
  }
}

// namespace ws/serverId:TournamentIdTD
export default {
  requestMethod: getDetails,
  triggerAction: 'TournamentDetailsResponse',
  responseHandlers: [
    {
      processMethod: null,
      mobxEventName: 'MainTourneyDetails',
    },
  ],
}
