import { TableConnector } from '../../connector'

const getRank = (rank: string) => {
  if (rank === '11') return 'J'
  else if (rank === '12') return 'Q'
  else if (rank === '13') return 'K'
  else return 'A'
}

const getSuit = (suit: string) => {
  if (suit === 'heart') return 'H'
  else if (suit === 'spade') return 'S'
  else if (suit === 'club') return 'C'
  else return 'D'
}

const getNumberOfCards = (gameId: number) => {
  switch (gameId) {
    case 2:
      return 4
    case 17:
      return 5
    default:
      return 2
  }
}

const getDealerSeatId = (response: any) => {
  if (response && response.spectators && response.spectators.details) {
    const seatInfo = response.spectators.details
    for (const user in Object.values(seatInfo)) {
      if (seatInfo[user].d === true) {
        return parseInt(seatInfo[user].tableIndex)
      }
    }
  }

  return []
}

const getCards = (cards: any) => {
  if (cards) {

    const result = []

    cards.split('~').toString().split(',').forEach(item => {
      if (item === 'card_back') {
        result.push('CB')
      } else if (item === '0' || item === '1') {
      } else {
        const cards = item.split('_')
        const suit = getSuit(cards[0])
        const rank = parseInt(cards[1]) > 10 ? getRank(cards[1]) : cards[1]
        result.push(rank + suit)
      }
    })

    return result
  }

  return null
}

const getSeatInfo = (response: any) => {

  if (response && response.spectators && response.spectators.details) {

    const responseSeatInfo = response.spectators.details

    const resultSeatInfo = {}

    const getCaption = (user) => {
      if (user.status === 1) return 'WaitForBB'
      else if (user.status === 2) return 'disconnected'
      else if (user.isSitOut) return 'sitOut'
      else if (user.userFold) return 'fold'
      else if (user.userAction) return user.userAction.toLowerCase()
      return 'none'
    }

    for (const user in responseSeatInfo) {
      const seatId = parseInt(responseSeatInfo[user].tableIndex)

      if (seatId === -1) continue

      const userInfo = responseSeatInfo[user]
      const balance = userInfo.tempBetBalance
      const userName = userInfo.userName
      const caption = getCaption(userInfo)
      const avatarId = userInfo.avatarNumber
      const playerId = userInfo.userId
      const level = userInfo.tierLevelName
      const cards = getCards(userInfo.playersCards)

      resultSeatInfo[seatId] = { seatId, balance, userName, caption, avatarId, playerId, level, cards }
    }

    return { allSeatsInfo: resultSeatInfo }
  }

  return {}
}

const getTableInfo = (response: any) => {
  if (response) {
    return {
      tableInfo: {
        numberOfSeats: response.maxPlayers,
        isAnonymous: response.anonymousTable,
        ritCheckBox: response.ritCheckBox,
        playerHandTime: response.playerHandTime,
        antiBankingTime: response.antiBankingTime,
        numberOfCards: getNumberOfCards(response.gameId),
      }
    }
  }

  return {}
}

const getPostBlindStatus = (response: any) => {
  if (response && response.spectators && response.spectators.details) {

    let status = 0
    const userDetails = response.spectators.details
    const userId = response.userId
    const autoPostBB = response.autoPostBB
    const numberOfPlayersPlaying = Object.values(userDetails).length

    for (const user in userDetails) {
      if (userDetails[user].userId === userId) {
        status = userDetails[user].status

        if (status === 1 && autoPostBB === 1) return 2
        else if (!userDetails[user].tableCards && numberOfPlayersPlaying > 2 && autoPostBB === 1) return 2
        else if (status === 1 && (!autoPostBB || autoPostBB === 2)) return 1
        else return 0
      }
    }
  }

  return 0
}

const getTableInitData = (response: any) => {
  if (response && response.spectators) {

    const res: any = {
      id: {
        gameId: response.gameId,
        tableId: response.roomId,
      },
      seatId: response.tableIndex,
      isSeated: response.tableIndex !== -1,
      isPlaying: response.playing,
      dealerSeatId: getDealerSeatId(response),
      playerNotes: response.players,
      bigBlind: response.bigBlind,
      smallBlind: response.smallBlind,
      numberOfSeats: response.maxPlayers,
    }

    if (response.autoPostBB || response.autoPostBB === 0) { res.postBlindStatus = getPostBlindStatus(response) }

    if (response.spectators.details) {
      const spectators: any = Object.values(response.spectators.details)
      for (const users of spectators) {
        if (users.sb) res.smallBlindSeatId = +users.tableIndex
        if (users.bb) res.bigBlindSeatId = +users.tableIndex
      }
    } else {
      res.smallBlindSeatId = null
      res.bigBlindSeatId = null
    }

    if (response.playing && response.playerCards) res.userCards = getCards(response.playerCards)

    return res
  }

  return {}
}

const getPotInfo = (response: any) => {
  if (!response) return {}

  const nonRitPots = response.potBetOrder ? Object.values(response.potBetOrder) : []
  const ritPots = response.potBetOrderRit ? Object.values(response.potBetOrderRit) : []

  return {
    // FIXME: After removing getTotalPotInfo this needs to be refactored!
    isInitial: true,
    totalPotAmount: response.potAmount,
    potAmountList: [...nonRitPots, ...ritPots]
  }
}

const getWaitingList = (response: any) => {
  return {
    waitingListUserIds: response.waitingListUserId || [],
    waitingListEnabled: response.waitingList || false
  }
}

const getTableChips = (response: any) => {
  if (response && response.spectators && response.spectators.details) {

    const chipsInfoResponse = response.spectators.details
    const chipsInfoResult: any = []

    Object.keys(chipsInfoResponse).forEach(key => {
      // FIXME: Use same code style across all files: field mapping and type conversion
      const amount = parseInt(chipsInfoResponse[key].betAmount)
      const seatId = parseInt(chipsInfoResponse[key].tableIndex)
      if (amount) chipsInfoResult[key] = { seatId, amount }
    })

    return chipsInfoResult
  }

  return null
}

const getSitOutDetails = (response: any) => {
  if (response && response.sitOutCheckBox) {
    return {
      sitOutMap: {
        sitOutAll: !!response.sitOutAll,
        sitOutTourney: !!response.sitOutTourney,
        sitOutNextHand: !!response.sitOutNextHand,
        sitOutNextBB: !!response.sitOutNextBB,
        sitOutCash: !!response.sitOutCash,
      },
    }
  }
  return null
}

const getDealCards = (response: any) => {

  const dealCards = {
    isInitial: true,
    userCards: [],
    currentUserSeatId: -1,
    numberOfCards: 0,
    seatIndices: [],
  }

  if (response) {
    dealCards.userCards = getCards(response.playerCards)
    dealCards.currentUserSeatId = response.tableIndex
    dealCards.numberOfCards = getNumberOfCards(response.gameId)

    if (response.spectators && response.spectators.details) {
      Object.values(response.spectators.details).forEach((user: any) => {
        if (parseInt(user.status) === 0 && !user.userFold && !user.isSitOut) {
          dealCards.seatIndices.push(parseInt(user.tableIndex))
        }
      })
    }
  }

  return dealCards
}

const getRemainingTimeInit = (response: any) => {

  if (response && response.timerResponse) {

    const source = response.timerResponse
    const result: any = {}

    const getUserTurnOptions = () => {
      const actionList = source.showList
      const showList: any = {}
      showList.callAmount = source.callAmount
      showList.fold = actionList.fold
      showList.check = actionList.check
      if (actionList.raised) {
        showList.raised = {
          min: actionList.scrollMinVal,
          max: actionList.scrollMaxVal
        }
      } else showList.raised = null
      return showList
    }

    const getTimerName = () => {
      if (source.extraTime) return 'ExtraTime'
      else if (source.disconnectExtraTime) return 'DisconnectedTime'
      else return 'TurnTime'
    }

    result.seatId = source.tableIndex + ''
    result.totalValue = source.totalTimerValue
    result.timerName = getTimerName()
    result.time = source.timeCounter

    if (source.playing)
      result.userTurnOptions = getUserTurnOptions()

    return result
  }

  return null
}

const getStaticBackCards = (response: any) => {
  // FIXME: Why do we need this?
  if (response.timerResponse)
    return null
  if (response && response.spectators && response.spectators.details) {
    const source = response.spectators.details
    const backCards = []
    for (const value in Object.values(response)) {
      const user = response[value]
      if (parseInt(user.status) === 0 && !user.userFold && !user.isSitOut) {
        backCards.push(parseInt(response[value].tableIndex))
      }
    }
    return { seatIndices: backCards, numberOfCards: getNumberOfCards(response.gameId) }
  }
  return {}
}

const getInitData = (this: TableConnector, response: any, gameType: number) => {

  const seatInfo = getSeatInfo(response)
  const tableInfo = getTableInfo(response)
  const tableInitData = getTableInitData(response)
  const potInfo = getPotInfo(response)
  const waitingList = getWaitingList(response)
  const tableChips = getTableChips(response)
  const sitOutDetails = getSitOutDetails(response)
  const dealCardsDetails = getDealCards(response)
  const timerDetails = getRemainingTimeInit(response)
  const showStaticBackCards = getStaticBackCards(response)

  const ritTableCards = (response.timerResponse && getCards(response.timerResponse.dealerCardsRit)) || []
  const nonRitTableCards = (response.timerResponse && getCards(response.timerResponse.dealerCards)) || []
  const allTableCards = [...ritTableCards, ...nonRitTableCards]
  const staticTableCards = response.spectators && response.spectators.dealerCards ? { cards: allTableCards } : null

  const playerStateChange = response.playerInGame ? { seatId: parseInt(response.tableIndex), status: 0 } : null

  // FIXME: Remove all events below once integrated with poker-table-view model.

  this.emit('seatInfo', seatInfo)
  this.emit('tableInfo', tableInfo)
  this.emit('tableInitData', tableInitData)
  this.emit('potInfo', potInfo)
  this.emit('waitingList', waitingList)

  response.spectators && this.emit('tableChips', tableChips)
  response.timerResponse && response.spectators && this.emit('showStaticBackCards', showStaticBackCards)
  response.spectators && response.spectators.dealerCards && this.emit('staticTableCards', staticTableCards)
  dealCardsDetails.seatIndices.length && this.emit('dealCards', dealCardsDetails)
  response.playerInGame && this.emit('playerStateChange', playerStateChange)
  response.timerResponse && this.emit('showSpinner', timerDetails)
  response.sitOutCheckBox && this.emit('sitOutDetails', sitOutDetails)

  return {
    seatInfo,
    tableInfo,
    tableInitData,
    potInfo,
    waitingList,
    tableChips,
    showStaticBackCards,
    staticTableCards,
    playerStateChange,
    sitOutDetails,
    dealCardsDetails,
    timerDetails,
  }
}

const init = async (this: TableConnector, roomId, tournamentId, serverId, gameType) => {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const request = {
    type: 'InitRequest',
    classObj: {
      messageId: -1,
      roomId: roomId,
      sessionId: session.SESSION_ID,
      gameType: gameType,
    }
  }

  const response = await this._socket.emitAsync('request', request)
  return getInitData.call(this, response.classObj, gameType)
}

export default {
  requestMethod: init
}
