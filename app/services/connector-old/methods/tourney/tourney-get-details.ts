import { TourneyConnector } from '../../connector'

function tourneyDetailsResponseHandler(response) {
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
  }))

  const tourneyDetails: any = data.details

  res.description = tourneyDetails.tournmentDesc
  res.prizeAmount = tourneyDetails.tournmentPrize
  res.reEntries = tourneyDetails.tournmentMaxEntries
  res.status = tourneyDetails.tournmentStatus
  res.buyIn = +tourneyDetails.tournmentBuyIn
  res.startingStake = +tourneyDetails.startingStake
  res.averageStake = +tourneyDetails.averageStake
  res.breakIn = +tourneyDetails.nextBreak
  res.currentLevel = tourneyDetails.currentLevel
  res.addOns = tourneyDetails.tournmentAddOnCount
  res.lateRegEndTime = tourneyDetails.lateRegEndTime
  res.rebuyInCount = tourneyDetails.tournmentRebuyInCount
  res.regButtonType = +tourneyDetails.tournmentRegButtonType
  res.regStartTime = tourneyDetails.regStartTime
  res.playerCount = tourneyDetails.tournmentRegPlayerCount
  res.tourneyStartTime = tourneyDetails.tournmentStartTime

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

  let count = 0
  if (res.tableList) {
    res.satelliteTableList = res.tableList.filter(ele => {
      if (ele.status === 1) {
        count++
        return true
      }
      return false
    })
  } else res.satelliteTableList = []
  res.satelliteCount = count
  const winnerList = data.tournamentWinnerList
  if (winnerList) {
    res.winnerList = winnerList.map(ele => ({
      rank: ele.rank,
      playerName: ele.userName,
      winAmount: ele.prizeDetails,
    }))
  } else res.winnerList = null

  return res
}

async function getDetails(this: TourneyConnector, tournamentId, serverId, gameType) {
  const socket = this.getSocket()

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
    const response = await socket.emitAsync('request', request)
    this.emit('tourneyDetailsResponse', tourneyDetailsResponseHandler(response))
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
      mobxEventName: 'tourneyDetails',
    },
  ],
}
