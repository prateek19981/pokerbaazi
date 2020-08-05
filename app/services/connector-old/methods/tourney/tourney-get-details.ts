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
    username: ele.username,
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

async function getDetails(
  this: TourneyConnector,
  roomId,
  tournamentId,
  serverId,
  gameType,
  lobbyId,
) {
  // const _socket = await this.getSocket(roomId, tournamentId, serverId, lobbyId)

  const request = {
    type: 'TournamentDetailsRequest',
    classObj: {
      tournamentId: tournamentId,
      gameType: gameType,
      userId: this.lobbyConnector._session.USER_ID,
      sessionId: this.lobbyConnector._session.SESSION_ID,
    },
  }

  try {
    const response = await this._socket.emitAsync('request', request)
    this.emit('tourneyDetailsResponse', tourneyDetailsResponseHandler)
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
