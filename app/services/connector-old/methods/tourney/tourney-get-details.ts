import { TourneyConnector } from '../../connector'

function tourneyDetailsResponseHandler(response) {
  if (!response) return {}
  const res: any = {}
  const data = response.classObj
  res.prizeList = data.tournamentPriceList.map(ele => ({
    label: ele.lable,
    visible: ele.visible === 'true',
    value: ele.value,
  }))

  res.entries = data.tournamentPlayerList.map(ele => ({
    rank: ele.rank,
    walletAmount: ele.walletAmount,
    username: ele.userName,
  }))

  const tourneyDetails: any = data.details

  res.description = tourneyDetails.tournmentDesc
  res.prizeAmount = tourneyDetails.tournmentPrize
  res.reEntries = tourneyDetails.tournmentMaxEntries
  res.status = tourneyDetails.tournmentStatus
  res.buyIn = tourneyDetails.tournmentBuyIn
  res.startingStake = tourneyDetails.startingStake
  res.averageStake = tourneyDetails.averageStake
  res.breakIn = tourneyDetails.nextBreak
  res.currentLevel = tourneyDetails.currentLevel
  res.addOns = tourneyDetails.tournmentAddOnCount
  res.lateRegEndTime = tourneyDetails.lateRegEndTime
  res.rebuyInCount = tourneyDetails.tournmentRebuyInCount
  res.regButtonType = tourneyDetails.tournmentRegButtonType

  const tableList = data.tournamentTablesList

  res.tableList = {
    playerCount: tableList.currentPlayersCount,
    status: tableList.status,
    maxStake: tableList.largestStake,
    minStake: tableList.smallestStake,
    tournamentId: tableList.tournamentId,
    tableId: tableList.tableId,
    tableName: tableList.tableName,
  }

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
