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
        seatId,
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
          seatId: +response.details[key].tableIndex,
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
    seatId: Number(response.tableIndex),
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
    seatId: response.tableIndex,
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
