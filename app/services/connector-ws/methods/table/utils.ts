import { TableConnector } from '@services'

export function getRank(this: TableConnector, rank: string) {
  if (rank === '11') return 'J'
  else if (rank === '12') return 'Q'
  else if (rank === '13') return 'K'
  else return 'A'
}

export function getSuit(this: TableConnector, suit: string) {
  if (suit === 'heart') return 'H'
  else if (suit === 'spade') return 'S'
  else if (suit === 'club') return 'C'
  else return 'D'
}

export function getNumberOfCards(this: TableConnector, gameId: number) {
  switch (gameId) {
    case 2:
      return 4
    case 17:
      return 5
    default:
      return 2
  }
}

export function splitCardsUtil(this: TableConnector, splitCards: any) {
  if (!splitCards) return null

  const result = []

  splitCards.split('~').toString().split(',').forEach(item => {
    if (item === 'card_back') {
      result.push('CB')
    } else if (item === '0' || item === '1') {
    } else {
      const cards = item.split('_')
      const suit = getSuit.call(this, cards[0])
      const rank = this.parseInt(cards[1]) > 10 ? getRank.call(this, cards[1]) : cards[1]
      result.push(rank + suit)
    }
  })

  return result
}

export function getDealerSeatId(this: TableConnector, response: any) {
  if (!response) return []
  for (const values in Object.values(response)) {
    if (response[values].d === true) {
      return this.parseInt(response[values].tableIndex)
    }
  }
  // Shouldn't return null
  // See https://moonshinetechnology.atlassian.net/browse/PB-1456
  return 0
}

function getCaption(this: TableConnector, user) {
  if (user.status === 1 || user.status === -1) return 'WaitForBB'
  else if (user.status === 2) return 'disconnected'
  else if (user.isSitOut) return 'sitOut'
  else if (user.userFold) return 'fold'
  else if (user.userAction) return user.userAction.toLowerCase()
  return 'none'
}

export function getSeatInfo(this: TableConnector, response: any) {

  if (response && response.spectators && response.spectators.details) {

    const responseSeatInfo = response.spectators.details

    const resultSeatInfo = {}

    for (const user in responseSeatInfo) {
      const seatId = this.parseInt(responseSeatInfo[user].tableIndex)
      if (seatId === -1) continue
      const cards = responseSeatInfo[user].playersCards
      resultSeatInfo[seatId] = {
        seatId: userSeatId,
        balance: this.parseFloat(responseSeatInfo[user].tempBetBalance),
        userName: this.parseString(responseSeatInfo[user].userName),
        caption: getCaption.call(this, responseSeatInfo[user]),
        avatarId: this.parseInt(responseSeatInfo[user].avatarNumber),
        playerId: this.parseInt(responseSeatInfo[user].userId),
        level: this.parseString(responseSeatInfo[user].tierLevelName),
        cards: splitCardsUtil.call(this, cards),
      }
    }

    return { allSeatsInfo: resultSeatInfo }
  }

  return {}

}

export function getTableChipsDetails(this: TableConnector, response: any) {
  const chipsInfo: any = []
  if (response && response.details) {
    Object.keys(response.details).forEach(key => {
      if (this.parseFloat(response.details[key].betAmount)) {
        chipsInfo[key] = {
          userSeatId: this.parseInt(response.details[key].tableIndex),
          amount: this.parseFloat(response.details[key].betAmount),
        }
      }
    })
  }
  return chipsInfo
}

export function flopValueHandler(this: TableConnector, response: any) {
  return { flopValue: 'preFlop' }
}

// export const getTotalPotInfo = (response: any) => {
//   if (!response) return {}
//
//   return {
//     totalPotAmount: response.potAmount,
//   }
// }

export function getUserActionDetails(this: TableConnector, response: any) {
  if (!response) return {}

  return {
    userSeatId: this.parseInt(response.tableIndex),
    lastUserTurnAction: this.parseString(response.actionPerformed.toLowerCase()),
    balance: this.parseInt(response.tempBetBalance),
    betAmount: this.parseFloat(response.betAmount),
    userName: this.parseString(response.userName),
  }
}

export function getRemainingTimeUserTurn(this: TableConnector, response: any) {
  if (!response) return null
  if (response.totalTimerValue !== response.timeCounter) return null

  const res: any = {}

  function getUserTurnOptions(this: TableConnector,) {
    const actionList = response.showList
    const showList: any = {}
    showList.callAmount = this.parseFloat(response.callAmount)
    showList.fold = actionList.fold
    showList.check = actionList.check
    if (actionList.raised) {
      showList.raised = { min: actionList.scrollMinVal, max: actionList.scrollMaxVal }
    } else showList.raised = null
    return showList
  }

  function getTimerName(this: TableConnector,) {
    if (response.extraTime) return 'ExtraTime'
    else if (response.disconnectExtraTime) return 'DisconnectedTime'
    else return 'TurnTime'
  }

  res.seatId = this.parseString(response.tableIndex)
  res.totalValue = this.parseFloat(response.totalTimerValue)
  res.timerName = getTimerName.call(this)
  res.time = this.parseString(response.timeCounter)
  if (response.playing) res.userTurnOptions = getUserTurnOptions.call(this)

  return res
}

export function getBestHandOrTableCards(this: TableConnector, response: any, identifier) {
  let res = []
  const splitCards =
    identifier === 'bestHandCards'
      ? response.dealerWinCards && response.dealerWinCards
      : response.dealerCards && response.dealerCards
  const cards = splitCardsUtil.call(this, splitCards)
  res = cards ? res.concat(cards) : null
  return res
}

export function getBetChips(this: TableConnector, response: any) {
  if (!response) return {}
  return {
    userSeatId: this.parseInt(response.tableIndex),
    betAmount: this.parseFloat(response.betAmount),
    balance: this.parseFloat(response.tempBetBalance),
  }
}

export function getPotInfo(this: TableConnector, response: any) {
  if (!response) return {}

  const nonRitPots = response.potBetOrder ? Object.values(response.potBetOrder) : []
  const ritPots = response.potBetOrderRit ? Object.values(response.potBetOrderRit) : []

  return {
    // FIXME: After removing getTotalPotInfo this needs to be refactored!
    isInitial: true,
    totalPotAmount: this.parseFloat(response.potAmount),
    potAmountList: [...nonRitPots, ...ritPots]
  }
}

export function getWaitingList(this: TableConnector, response: any) {
  return {
    waitingListUserIds: response.waitingListUserId || [],
    waitingListEnabled: response.waitingList || false
  }
}

export function getCards(this: TableConnector, cards: any) {
  if (cards) {

    const result = []

    cards.split('~').toString().split(',').forEach(item => {
      if (item === 'card_back') {
        result.push('CB')
      } else if (item === '0' || item === '1') {
      } else {
        const cards = item.split('_')
        const suit = getSuit.call(this, cards[0])
        const rank = parseInt(cards[1]) > 10 ? getRank.call(this, cards[1]) : cards[1]
        result.push(rank + suit)
      }
    })

    return result
  }

  return null
}

export function getTableInfo(this: TableConnector, response: any) {
  if (response) {
    return {
      tableInfo: {
        numberOfSeats: this.parseInt(response.maxPlayers),
        isAnonymous: response.anonymousTable,
        ritCheckBox: response.ritCheckBox,
        playerHandTime: this.parseString(response.playerHandTime),
        antiBankingTime: this.parseString(response.antiBankingTime),
        numberOfCards: getNumberOfCards.call(this, response.gameId),
      }
    }
  }

  return {}
}

export function getPostBlindStatus(this: TableConnector, response: any) {
  if (response && response.spectators && response.spectators.details) {

    let status = 0
    const userDetails = response.spectators.details
    const userId = this.parseInt(response.userId)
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

export function getTableInitData(this: TableConnector, response: any) {
  if (response && response.spectators) {

    const res: any = {
      id: {
        gameId: this.parseInt(response.gameId),
        tableId: this.parseInt(response.roomId),
      },
      userSeatId: this.parseInt(response.tableIndex),
      isSeated: response.tableIndex !== -1,
      isPlaying: response.playing,
      dealerSeatId: getDealerSeatId.call(this, response),
      playerNotes: response.players,
      bigBlind: this.parseInt(response.bigBlind),
      smallBlind: this.parseInt(response.smallBlind),
      numberOfSeats: this.parseInt(response.maxPlayers),
    }

    if (response.autoPostBB || response.autoPostBB === 0) { res.postBlindStatus = getPostBlindStatus.call(this, response) }

    if (response.spectators.details) {
      const spectators: any = Object.values(response.spectators.details)
      for (const users of spectators) {
        if (users.sb) res.smallBlindSeatId = this.parseInt(users.tableIndex)
        if (users.bb) res.bigBlindSeatId = this.parseInt(users.tableIndex)
      }
    } else {
      res.smallBlindSeatId = null
      res.bigBlindSeatId = null
    }

    if (response.playing && response.playerCards) res.userCards = getCards.call(this, response.playerCards)

    return res
  }

  return {}
}

export function getTableChips(this: TableConnector, response: any) {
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

export function getSitOutDetails(this: TableConnector, response: any) {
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

export function getDealCards(this: TableConnector, response: any) {

  const dealCards = {
    isInitial: true,
    userCards: [],
    currentUserSeatId: -1,
    numberOfCards: 0,
    seatIndices: [],
  }

  if (response) {
    dealCards.userCards = getCards.call(this, response.playerCards)
    dealCards.currentUserSeatId = this.parseInt(response.tableIndex)
    dealCards.numberOfCards = getNumberOfCards.call(this, response.gameId)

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

export function getRemainingTimeInit(this: TableConnector, response: any) {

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

    result.seatId = this.parseString(source.tableIndex)
    result.totalValue = this.parseInt(source.totalTimerValue)
    result.timerName = getTimerName()
    result.time = source.timeCounter

    if (source.playing)
      result.userTurnOptions = getUserTurnOptions()

    return result
  }

  return null
}

export function getStaticBackCards(this: TableConnector, response: any) {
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
    return { seatIndices: backCards, numberOfCards: getNumberOfCards.call(this, response.gameId) }
  }
  return {}
}
