export const getRank = (rank: string) => {
  if (rank === '11') return 'J'
  else if (rank === '12') return 'Q'
  else if (rank === '13') return 'K'
  else return 'A'
}

export const getSuit = (suit: string) => {
  if (suit === 'heart') return 'H'
  else if (suit === 'spade') return 'S'
  else if (suit === 'club') return 'C'
  else return 'D'
}

export const getNumberOfCards = (gameId: number) => {
  switch (gameId) {
    case 2:
      return 4
    case 17:
      return 5
    default:
      return 2
  }
}

export const splitCardsUtil = (splitCards: any) => {
  if (!splitCards) return null

  const result = []

  splitCards.split('~').toString().split(',').forEach(item => {
    if (item === 'card_back') {
      result.push('CB')
    } else if (item === '0' || item === '1') {
    } else {
      const cards = item.split('_')
      const suit = getSuit(cards[0])
      const rank = Number(cards[1]) > 10 ? getRank(cards[1]) : cards[1]
      result.push(rank + suit)
    }
  })

  return result
}

export const getDealerSeatId = (response: any) => {
  if (!response) return []
  for (const values in Object.values(response)) {
    if (response[values].d === true) {
      return Number(response[values].tableIndex)
    }
  }
  // Shouldn't return null
  // See https://moonshinetechnology.atlassian.net/browse/PB-1456
  return 0
}

export const getSeatInfo = (response: any) => {

  if (response && response.spectators && response.spectators.details) {

    const responseSeatInfo = response.spectators.details

    const resultSeatInfo = {}

    const getCaption = (user) => {
      if (user.status === 1 || user.status === -1) return 'WaitForBB'
      else if (user.status === 2) return 'disconnected'
      else if (user.isSitOut) return 'sitOut'
      else if (user.userFold) return 'fold'
      else if (user.userAction) return user.userAction.toLowerCase()
      return 'none'
    }

    for (const user in responseSeatInfo) {
      const seatId = Number(responseSeatInfo[user].tableIndex)
      if (seatId === -1) continue
      const cards = responseSeatInfo[user].playersCards
      resultSeatInfo[seatId] = {
        seatId: userSeatId,
        balance: responseSeatInfo[user].tempBetBalance,
        userName: responseSeatInfo[user].userName,
        caption: getCaption(responseSeatInfo[user]),
        avatarId: responseSeatInfo[user].avatarNumber,
        playerId: responseSeatInfo[user].userId,
        level: responseSeatInfo[user].tierLevelName,
        cards: splitCardsUtil(cards),
      }
    }

    return { allSeatsInfo: resultSeatInfo }
  }

  return {}

}

export const getTableChipsDetails = (response: any) => {
  const chipsInfo: any = []
  if (response && response.details) {
    Object.keys(response.details).forEach(key => {
      if (+response.details[key].betAmount) {
        chipsInfo[key] = {
          userSeatId: +response.details[key].tableIndex,
          amount: +response.details[key].betAmount,
        }
      }
    })
  }
  return chipsInfo
}

export const flopValueHandler = (response: any) => {
  return { flopValue: 'preFlop' }
}

// export const getTotalPotInfo = (response: any) => {
//   if (!response) return {}
//
//   return {
//     totalPotAmount: response.potAmount,
//   }
// }

export const getUserActionDetails = (response: any) => {
  if (!response) return {}

  return {
    userSeatId: Number(response.tableIndex),
    lastUserTurnAction: response.actionPerformed.toLowerCase(),
    balance: Number(response.tempBetBalance),
    betAmount: response.betAmount,
    userName: response.userName,
  }
}

export const getRemainingTimeUserTurn = (response: any) => {
  if (!response) return null
  if (response.totalTimerValue !== response.timeCounter) return null

  const res: any = {}

  function getUserTurnOptions() {
    const actionList = response.showList
    const showList: any = {}
    showList.callAmount = response.callAmount
    showList.fold = actionList.fold
    showList.check = actionList.check
    if (actionList.raised) {
      showList.raised = { min: actionList.scrollMinVal, max: actionList.scrollMaxVal }
    } else showList.raised = null
    return showList
  }

  function getTimerName() {
    if (response.extraTime) return 'ExtraTime'
    else if (response.disconnectExtraTime) return 'DisconnectedTime'
    else return 'TurnTime'
  }

  res.seatId = response.tableIndex + ''
  res.totalValue = response.totalTimerValue
  res.timerName = getTimerName()
  res.time = response.timeCounter
  if (response.playing) res.userTurnOptions = getUserTurnOptions()

  return res
}

export const getBestHandOrTableCards = (response: any, identifier) => {
  let res = []
  const splitCards =
    identifier === 'bestHandCards'
      ? response.dealerWinCards && response.dealerWinCards
      : response.dealerCards && response.dealerCards
  const cards = splitCardsUtil(splitCards)
  res = cards ? res.concat(cards) : null
  return res
}

export const getBetChips = (response: any) => {
  if (!response) return {}
  return {
    userSeatId: response.tableIndex,
    betAmount: response.betAmount,
    balance: response.tempBetBalance,
  }
}

export const getPotInfo = (response: any) => {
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

export const getWaitingList = (response: any) => {
  return {
    waitingListUserIds: response.waitingListUserId || [],
    waitingListEnabled: response.waitingList || false
  }
}

export const getCards = (cards: any) => {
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

export const getTableInfo = (response: any) => {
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

export const getPostBlindStatus = (response: any) => {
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

export const getTableInitData = (response: any) => {
  if (response && response.spectators) {

    const res: any = {
      id: {
        gameId: response.gameId,
        tableId: response.roomId,
      },
      userSeatId: response.tableIndex,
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

export const getTableChips = (response: any) => {
  if (response && response.spectators && response.spectators.details) {

    const chipsInfoResponse = response.spectators.details
    const chipsInfoResult: any = []

    Object.keys(chipsInfoResponse).forEach(key => {
      // FIXME: Use same code style across all files: field mapping and type conversion
      const amount = parseInt(chipsInfoResponse[key].betAmount)
      const seatId = parseInt(chipsInfoResponse[key].tableIndex)
      if (amount) chipsInfoResult[key] = { seatId: userSeatId, amount }
    })

    return chipsInfoResult
  }

  return null
}

export const getSitOutDetails = (response: any) => {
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

export const getDealCards = (response: any) => {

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

export const getRemainingTimeInit = (response: any) => {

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

export const getStaticBackCards = (response: any) => {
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
