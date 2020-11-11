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
  const result = []
  if (splitCards) {
    splitCards.split('~').toString().split(',').forEach(item => {
      item = this.parseString(item)
      if (item === 'card_back') {
        result.push('CB')
      } else if (item === '0' || item === '1') {
      } else {
        const cards = item.split('_')
        const suit = getSuit.call(this, this.parseString(cards[0]))
        const rank = this.parseInt(cards[1]) > 10 ? getRank.call(this, this.parseString(cards[1])) : this.parseString(cards[1])
        result.push(rank + suit)
      }
    })
  }

  return result
}

export function getDealerSeatId(this: TableConnector, response: any) {
  if (response) {
    const userInfo: any = Object.values(response)
    for (const user of userInfo) {
      if (this.parseBool(user.d)) {
        return this.parseInt(user.tableIndex)
      }
    }
  }

  return 0
}

function getCaption(this: TableConnector, user) {
  if (this.parseInt(user.status) === 1 || this.parseInt(user.status) === -1) return 'WaitForBB'
  else if (this.parseInt(user.status) === 2) return 'disconnected'
  else if (this.parseBool(user.isSitOut)) return 'sitOut'
  else if (this.parseBool(user.userFold)) return 'fold'
  else if (this.parseString(user.userAction)) return user.userAction.toLowerCase()
  return 'none'
}

export function getSeatInfo(this: TableConnector, response: any) {
  const data: any = []

  if (response && response.spectators && response.spectators.details) {
    const source: any = Object.values(response.spectators.details)
    for (const user of source) {
      const seatId = this.parseInt(user.tableIndex)
      if (seatId === -1) continue
      const cards = this.parseString(user.playersCards)
      data.push({
        seatId,
        userId: this.parseInt(user.userId),
        avatarId: this.parseInt(user.avatarNumber),
        username: this.parseString(user.userName),
        stake: this.parseFloat(user.tempBetBalance),
        level: this.parseString(user.tierLevelName),
        state: getCaption.call(this, user),
        cards: splitCardsUtil.call(this, cards)
      })
    }
  }

  return data
}

export function getTableChipsDetails(this: TableConnector, response: any) {
  const data = {}

  if (response && response.details) {
    Object.keys(response.details).forEach(key => {
      if (this.parseFloat(response.details[key].betAmount)) {
        data[key] = {
          seatId: this.parseInt(response.details[key].tableIndex),
          amount: this.parseFloat(response.details[key].betAmount)
        }
      }
    })
  }

  return data
}

export function getUserActionDetails(this: TableConnector, response: any) {
  const data = {
    seatId: -1,
    lastUserTurnAction: '',
    balance: 0,
    betAmount: 0,
    userName: '',
  }

  if (response) {
    data.seatId = this.parseInt(response.tableIndex)
    data.lastUserTurnAction = this.parseString(response.actionPerformed.toLowerCase())
    data.balance = this.parseInt(response.tempBetBalance)
    data.betAmount = this.parseFloat(response.betAmount)
    data.userName = this.parseString(response.userName)
  }

  return data
}

function getTimerName(this: TableConnector, response: any) {
  if (response.extraTime) return 'ExtraTime'
  else if (response.disconnectExtraTime) return 'DisconnectedTime'
  else return 'TurnTime'
}

function getUserTurnOptions(this: TableConnector, response: any) {
  if (response && response.showList) {
    const actionList = response.showList
    const showList: any = {}

    showList.callAmount = this.parseFloat(response.callAmount)
    showList.fold = this.parseBool(actionList.fold)
    showList.check = this.parseBool(actionList.check)
    if (this.parseBool(actionList.raised)) {
      showList.raised = { min: this.parseInt(actionList.scrollMinVal), max: this.parseInt(actionList.scrollMaxVal) }
    } else showList.raised = null
    return showList
  }

  return {}
}

export function getRemainingTimeUserTurn(this: TableConnector, response: any) {
  const data: any = {}

  if (response) {
    if (this.parseInt(response.totalTimerValue) !== this.parseInt(response.timeCounter)) {
      return data
    }

    data.seatId = this.parseString(response.tableIndex)
    data.totalValue = this.parseFloat(response.totalTimerValue)
    data.timerName = getTimerName.call(this, response)
    data.time = this.parseString(response.timeCounter)

    if (this.parseBool(response.playing)) {
      data.userTurnOptions = getUserTurnOptions.call(this, response)
    }
  }

  return data
}

export function getBestHandOrTableCards(this: TableConnector, response: any, identifier) {
  let res = []

  if (response) {
    const splitCards = identifier === 'bestHandCards'
      ? this.parseString(response.dealerWinCards)
      : this.parseString(response.dealerCards)
    const cards = splitCardsUtil.call(this, this.parseString(splitCards))
    res = cards ? res.concat(cards) : null
  }

  return res
}

export function getBetChips(this: TableConnector, response: any) {
  const data: any = {}
  if (response) {
    data.seatId = this.parseInt(response.tableIndex)
    data.betAmount = this.parseFloat(response.betAmount)
    data.balance = this.parseFloat(response.tempBetBalance)
  }

  return data
}

export function getPotInfo(this: TableConnector, response: any) {
  const data = {
    totalPotAmount: 0,
    potAmountList: [],
  }

  if (response) {
    data.totalPotAmount = this.parseFloat(response.potAmount)
    Object.values(response.potBetOrder || {}).forEach(pot => data.potAmountList.push(this.parseInt(pot)))
    Object.values(response.potBetOrderRit || {}).forEach(pot => data.potAmountList.push(this.parseInt(pot)))
  }

  return data
}

export function getWaitingList(this: TableConnector, response: any) {
  if (response && response.waitingListUserId) {
    return {
      waitingListUserIds: response.waitingListUserId.map(item => this.parseInt(item)),
      waitingListEnabled: this.parseBool(response.waitingListButton)
    }
  }

  return {}
}

export function getCards(this: TableConnector, cards: any) {
  if (cards) {

    const result = []

    this.parseString(cards.split('~')).split(',').forEach(item => {
      item = this.parseString(item)
      if (item === 'card_back') {
        result.push('CB')
      } else if (item === '0' || item === '1') {
      } else {
        const cards = item.split('_')
        const suit = getSuit.call(this, this.parseString(cards[0]))
        const rank = parseInt(cards[1]) > 10 ? getRank.call(this, this.parseString(cards[1])) : this.parseString(cards[1])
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
        isAnonymous: this.parseBool(response.anonymousTable),
        ritCheckBox: this.parseBool(response.ritCheckBox),
        playerHandTime: this.parseString(response.playerHandTime),
        antiBankingTime: this.parseString(response.antiBankingTime),
        numberOfCards: getNumberOfCards.call(this, response.gameId)
      }
    }
  }

  return {}
}

export function getPostBlindStatus(this: TableConnector, response: any) {
  if (response && response.spectators && response.spectators.details) {

    let status = 0
    const userDetails: any = Object.values(response.spectators.details)
    const userId = this.parseInt(response.userId)
    const autoPostBB = this.parseInt(response.autoPostBB)
    const numberOfPlayersPlaying = this.parseInt(userDetails.length)

    for (const user of userDetails) {
      if (this.parseInt(user.userId) === userId) {
        status = this.parseInt(user.status)

        if (status === 1 && autoPostBB === 1) return 2
        else if (!this.parseBool(user.tableCards) && numberOfPlayersPlaying > 2 && autoPostBB === 1) return 2
        else if (status === 1 && (!autoPostBB || autoPostBB === 2)) return 1
        else return 0
      }
    }
  }

  return 0
}

export function getTableInitData(this: TableConnector, response: any) {
  if (response && response.spectators) {
    const source = response.spectators.details
    const userNotes = []

    if (response.players) {
      const playersInfo: any = Object.entries(response.players)
      for (const [key, value] of playersInfo) {
        userNotes.push({
          username: this.parseString(value.name),
          color: this.parseString(value.color),
          message: this.parseString(value.message)
        })
      }
    }

    // FIXME: Should we use getId function here also on tranforming 'id' param?

    const res: any = {
      // id: {
      //   gameId: this.parseInt(response.gameId),
      //   tableId: this.parseInt(response.roomId),
      // },
      userSeatId: this.parseInt(response.tableIndex),
      userSeated: this.parseInt(response.tableIndex) !== -1,
      userInGame: this.parseBool(response.playing),
      dealSeatId: getDealerSeatId.call(this, source),
      gameBigBlind: this.parseInt(response.bigBlind),
      gameSmallBlind: this.parseInt(response.smallBlind),
      gameNumberOfSeats: this.parseInt(response.maxPlayers),
      gameAnonymous: this.parseBool(response.anonymousTable),
      gameOptionRit: this.parseBool(response.ritCheckBox),
      // playerHandTime: this.parseString(response.playerHandTime),
      gameAntiBankingTime: this.parseInt(response.antiBankingTime),
      gameNumberOfCards: getNumberOfCards.call(this, response.gameId),
      userNotes
    }

    if (this.parseBool(response.autoPostBB) || this.parseInt(response.autoPostBB) === 0) { res.postBlindStatus = getPostBlindStatus.call(this, response) }

    if (response.playing && response.playerCards) {
      res.userCards = getCards.call(this, response.playerCards)
    }

    return res
  }

  return {}
}

export function getTableChips(this: TableConnector, response: any) {
  if (response && response.spectators && response.spectators.details) {

    const chipsInfoResponse = response.spectators.details
    const chipsInfoResult: any = []

    Object.keys(chipsInfoResponse).forEach(key => {
      const amount = parseInt(chipsInfoResponse[key].betAmount)
      const seatId = parseInt(chipsInfoResponse[key].tableIndex)
      if (amount) chipsInfoResult[key] = { seatId, amount }
    })

    return chipsInfoResult
  }

  return {}
}

export function getSitOutDetails(this: TableConnector, response: any) {
  if (response && response.sitOutCheckBox) {
    return {
      sitOutAll: this.parseBool(response.sitOutAll),
      sitOutTourney: this.parseBool(response.sitOutTourney),
      sitOutNextHand: this.parseBool(response.sitOutNextHand),
      sitOutNextBB: this.parseBool(response.sitOutNextBB),
      sitOutCash: this.parseBool(response.sitOutCash)
    }
  }

  return {}
}

export function getDealCards(this: TableConnector, response: any) {

  const dealCards = {
    isInitial: true, // FIXME: Why this field?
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
        if (parseInt(user.status) === 0 && !this.parseBool(user.userFold) && !this.parseBool(user.isSitOut)) {
          dealCards.seatIndices.push(parseInt(user.tableIndex))
        }
      })
    }
  }

  return dealCards
}

export function getRemainingTimeInit(this: TableConnector, response: any) {
  const result: any = {}

  if (response && response.timerResponse) {

    const source = response.timerResponse

    result.seatId = this.parseString(source.tableIndex)
    result.timerName = getTimerName.call(this, source)
    result.time = this.parseInt(source.timeCounter)

    if (this.parseBool(source.playing))
      result.userTurnOptions = getUserTurnOptions.call(this, source)
  }

  return result
}

export function getStaticBackCards(this: TableConnector, response: any) {
  if (!response.timerResponse)
    return {}

  if (response && response.spectators && response.spectators.details) {
    const source = response.spectators.details
    const seatIndices = []
    const userInfo: any = Object.values(source)

    for (const user of userInfo) {
      if (parseInt(user.status) === 0 && !this.parseBool(user.userFold) && !this.parseBool(user.isSitOut)) {
        seatIndices.push(parseInt(user.tableIndex))
      }
    }

    return { seatIndices, numberOfCards: getNumberOfCards.call(this, this.parseInt(response.gameId)) }
  }

  return {}
}

function getSeatId(this: TableConnector, playerId, response) {
  if (response && response.spectators && response.spectators.details) {
    const userInfo: any = Object.values(response.spectators.details)

    for (const user of userInfo) {
      if (playerId === this.parseInt(userInfo.userId)) {
        return this.parseInt(userInfo.tableIndex)
      }
    }

    return -1
  }

  return -1
}

function getWinnerInfo(this: TableConnector, playerId, response) {
  if (response && (response.otherDetails || response.otherDetailsRit)) {
    const userInfo: any = Object.values(response.otherDetails) || []
    const userInfoRit: any = Object.values(response.otherDetailsRit) || []

    for (const user of userInfo) {
      if (playerId === this.parseInt(userInfo.userId)) {
        return {
          seatId: this.parseInt(userInfo.tableIndex),
          balance: this.parseFloat(userInfo.tempBetBalance),
          userCards: splitCardsUtil.call(this, user.playersCards)
        }
      }
    }

    for (const user of userInfoRit) {
      if (playerId === this.parseInt(userInfo.userId)) {
        return {
          seatId: this.parseInt(userInfo.tableIndex),
          balance: this.parseFloat(userInfo.tempBetBalance),
          userCards: splitCardsUtil.call(this, user.playersCards)
        }
      }
    }

    return -1
  }

  return -1
}

export function getWinnerBalance(this: TableConnector, response) {
  const data: any = []

  if (response && response.winnerResponse) {
    const indices = this.parseBool(response.tableIndex) && this.parseString(response.tableIndex).split('|')
    if (indices) {
      const winnerInfo: any = Object.values(response.spectators.details)
      for (const winner of winnerInfo) {
        if (indices.indexOf(this.parseString(winner.tableIndex)) !== -1) {
          data.push({
            seatId: this.parseInt(winner.tableIndex),
            amount: this.parseFloat(winner.tempBetBalance)
          })
        }
      }
    }
  }

  return data
}

export function getAutoMuckCards(this: TableConnector, response) {
  const data: any = { timestamp: 0, userCards: [] }

  if (response && response.winnerResponse) {
    const winningUserIds = this.parseString(response.userId) ? this.parseString(response.userId).split('|') : '-1'
    const userInfo: any = Object.values(response.spectators.details)
    for (const user of userInfo) {
      if (this.parseInt(user.autoMuck) === 0 && winningUserIds.indexOf(this.parseString(user.userId)) === -1) {
        data.userCards.push({
          seatId: this.parseInt(user.tableIndex),
          userCards: splitCardsUtil.call(this, this.parseString(user.playersCards))
        })
      }
    }
  }

  data.timestamp = this.parseInt(response.timestamp)
  return data
}

function getUserShowCards(this: TableConnector, response) {
  if (response && response.winnerResponse && response.winnerResponse.showCardDetails) {
    return Object.entries(response.showCardDetails).map(user => {
      return {
        cards: splitCardsUtil.call(this, this.parseString(user[1])),
        seatId: getSeatId.call(this, this.parseInt(user[0]), response)
      }
    })
  }

  return {}
}

// FIXME: Fix getWinType

function getWinType(this: TableConnector, response) {
  if (response) {
    const winType = this.parseString(response.winTypeRit) || this.parseString(response.winType)
    return winType.split('|')[0].split("_").join(" ").toUpperCase()
  }

  return null
}

function getConcatedRitValues(this: TableConnector, value, ritValue) {
  if (value) {
    const result = this.parseString(value) ? this.parseString(value).split('|') : []
    const resultRit = this.parseString(ritValue) ? this.parseString(ritValue).split('|') : []
    return [...result, ...resultRit]
  }

  return []
}

export function getWinnerDetails(this: TableConnector, response) {
  if (response && response.winnerResponse) {
    const source = response.winnerResponse
    const winnersInfo = []
    const winningUserId = getConcatedRitValues.call(this, response.userId, response.userIdRit)

    const data = winningUserId.map((userId, index) => {
      const { seatId, balance, userCards } = getWinnerInfo.call(this, this.parseInt(userId), source)
      const profit = getConcatedRitValues.call(this, response.gameProfit, response.gameProfitRit)[index] || 0
      const winAmount = getConcatedRitValues.call(this, response.winAmountNoRake, response.winAmountNoRakeRit)[index] || 0
      const bestHandCards = getBestHandOrTableCards.call(this, source, 'bestHandCards')
      const winCards = getBestHandOrTableCards.call(this, source, 'tableCards')
      const winnerHandInfo = getWinType.call(this, source)
      return { seatId, profit, winAmount, balance, userCards, bestHandCards, winCards, winnerHandInfo }
    })
  }

  return []
}

export function getOpenCards(this: TableConnector, response) {
  const data: any = []
  if (response && response.winnerResponse) {
    const { userCards } = getAutoMuckCards.call(this, response)
    const { winnerInfo } = getWinnerInfo.call(this, response)
    const showCards = getUserShowCards.call(this, response)

    winnerInfo.forEach(info => {
      data.push({
        seatId: this.parseInt(info.seatId),
        userCards: info.userCards,
        winCards: info.winCards
      })
    })

    userCards.forEach(info => {
      data.push({
        seatId: this.parseInt(info.seatId),
        userCards: info.userCards,
        winCards: []
      })
    })

    showCards && showCards.forEach(info => {
      data.push({
        seatId: this.parseInt(info.seatId),
        userCards: info.cards,
        winCards: []
      })
    })
  }

  data.timestamp = this.parseInt(response.timestamp)
  return data
}

// Init methods -------------------->

export function getSeatInfoInit(this: TableConnector, response: any) {
  const data: any = []

  if (response && response.spectators && response.spectators.details) {
    const source: any = Object.values(response.spectators.details)
    for (const user of source) {
      const seatId = this.parseInt(user.tableIndex)
      if (seatId === -1) continue
      const cards = this.parseString(user.playersCards)
      data.push({
        seatId,
        userId: this.parseInt(user.userId),
        avatarId: this.parseInt(user.avatarNumber),
        username: this.parseString(user.userName),
        stake: this.parseFloat(user.tempBetBalance),
        level: this.parseString(user.tierLevelName),
        state: getCaption.call(this, user),
        cards: splitCardsUtil.call(this, cards)
      })
    }
  }

  return data
}

export function getUserNotesInit(this: TableConnector, response) {
  const userNotes = []
  if (response) {
    if (response.players) {
      const playersInfo: any = Object.entries(response.players)
      for (const [key, value] of playersInfo) {
        userNotes.push({
          username: this.parseString(value.name),
          color: this.parseString(value.color),
          message: this.parseString(value.message)
        })
      }
    }
  }

  return userNotes
}

export function getOpenCardsInit(this: TableConnector, response) {
  const cards = []
  if (response.timerResponse) {
    const ritTableCards = (getCards.call(this, this.parseString(response.timerResponse.dealerCardsRit))) || []
    const nonRitTableCards = (getCards.call(this, this.parseString(response.timerResponse.dealerCards))) || []
    cards.push([...ritTableCards, ...nonRitTableCards])
  }

  return cards

}

export function getDealerSeatIdInit(this: TableConnector, response: any) {
  if (response && response.spectators && response.spectators.details) {
    const source = response.spectators.details
    const userInfo: any = Object.values(source)
    for (const user of userInfo) {
      if (this.parseBool(user.d)) {
        return this.parseInt(user.tableIndex)
      }
    }
  }

  return 0
}

export function getCardsInit(this: TableConnector, response: any) {
  const result = []
  if (response && response.playing && response.playerCards) {
    const source = response.playerCards

    this.parseString(source.split('~')).split(',').forEach(item => {
      item = this.parseString(item)
      if (item === 'card_back') {
        result.push('CB')
      } else if (item === '0' || item === '1') {
      } else {
        const cards = item.split('_')
        const suit = getSuit.call(this, this.parseString(cards[0]))
        const rank = parseInt(cards[1]) > 10 ? getRank.call(this, this.parseString(cards[1])) : this.parseString(cards[1])
        result.push(rank + suit)
      }
    })
  }

  return result
}

export function getCaptionInit(this: TableConnector, user) {
  if (this.parseInt(user.status) === 1 || this.parseInt(user.status) === -1) return 'WaitForBB'
  else if (this.parseInt(user.status) === 2) return 'disconnected'
  else if (this.parseBool(user.isSitOut)) return 'sitOut'
  else if (this.parseBool(user.userFold)) return 'fold'
  else if (this.parseString(user.userAction)) return user.userAction.toLowerCase()
  return 'none'
}

export function getUserStateInit(this: TableConnector, response) {
  const data: any = []

  if (response && response.spectators && response.spectators.details) {
    const source: any = Object.values(response.spectators.details)
    for (const user of source) {
      data.push({
        state: getCaption.call(this, user),
      })
    }
  }

  return data
}

export function getTimerNameInit(this: TableConnector, response: any) {
  if (response.extraTime) return 'ExtraTime'
  else if (response.disconnectExtraTime) return 'DisconnectedTime'
  else return 'TurnTime'
}

export function getUserTurnOptionsInit(this: TableConnector, response: any) {
  if (response && response.showList) {
    const actionList = response.showList
    const showList: any = {}

    showList.callAmount = this.parseFloat(response.callAmount)
    showList.fold = this.parseBool(actionList.fold)
    showList.check = this.parseBool(actionList.check)
    if (this.parseBool(actionList.raised)) {
      showList.raised = { min: this.parseInt(actionList.scrollMinVal), max: this.parseInt(actionList.scrollMaxVal) }
    } else showList.raised = null
    return showList
  }

  return {}
}

export function getTurnDetailsInit(this: TableConnector, response) {
  const data: any = {}
  if (response && response.timerResponse) {
    const source = response.timerResponse
    data.timerName = getTimerName.call(this, source)
    data.time = this.parseInt(source.timeCounter)

    if (this.parseBool(source.playing))
      data.userTurnOptions = getUserTurnOptions.call(this, source)
    data.turnSeatId = this.parseInt(source.tableIndex)
  }

  return data
}

export function getGameShowPostBlindInit(this: TableConnector, response: any) {
  const data = { gamePostBlind: false, showPostBlindCheckbox: false }

  if (this.parseBool(response.autoPostBB) || this.parseInt(response.autoPostBB) === 0) {
    if (response && response.spectators && response.spectators.details) {

      const userDetails: any = Object.values(response.spectators.details)
      const userId = this.parseInt(response.userId)
      const autoPostBB = this.parseInt(response.autoPostBB)
      const numberOfPlayersPlaying = this.parseInt(userDetails.length)

      const user = userDetails.find(user => this.parseInt(user.userId) === userId)
      if (user) {
        const status = this.parseInt(user.status)
        if (autoPostBB === 1 && (status === 1 || (!this.parseBool(user.tableCards) && numberOfPlayersPlaying > 2))) {
          data.gamePostBlind = true
          data.showPostBlindCheckbox = true
        } else if (status === 1 && (!autoPostBB || autoPostBB === 2)) {
          data.gamePostBlind = true
        }
      }
    }
  }

  return data
}

export function getWaitingListInit(this: TableConnector, response: any) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const data: any = {
    userPosition: -1,
    showCheckbox: false,
    joined: false,
    timestamp: 0
  }

  if (response && response.waitingListUserId) {
    data.userPosition = response.waitingListUserId.findIndex(item => this.parseInt(session.USER_ID))
    data.showCheckbox = this.parseBool(response.waitingListButton)
    data.joined = data.userPosition >= 0
    data.timestamp = this.parseInt(response.timestamp)
  }

  return data
}

export function getSitOutDetailsInit(this: TableConnector, response: any) {
  if (response && response.sitOutCheckBox) {
    return {
      sitOutAll: this.parseBool(response.sitOutAll),
      sitOutTourney: this.parseBool(response.sitOutTourney),
      sitOutNextHand: this.parseBool(response.sitOutNextHand),
      sitOutNextBB: this.parseBool(response.sitOutNextBB),
      sitOutCash: this.parseBool(response.sitOutCash)
    }
  }

  return {}
}

export function getDealCardsInit(this: TableConnector, response: any) {

  const dealCards = {
    userCards: [], // FIXME: Is this field needed here ?
    currentUserSeatId: -1, // FIXME: Is this field needed here ?
    seatIndices: [],
  }

  if (response) {
    dealCards.userCards = getCards.call(this, response.playerCards)
    dealCards.currentUserSeatId = this.parseInt(response.tableIndex)

    if (response.spectators && response.spectators.details) {
      Object.values(response.spectators.details).forEach((user: any) => {
        if (parseInt(user.status) === 0 && !this.parseBool(user.userFold) && !this.parseBool(user.isSitOut)) {
          dealCards.seatIndices.push(parseInt(user.tableIndex))
        }
      })
    }
  }

  return dealCards
}

export function getFlopStateInit(this: TableConnector, response) {
  return response.length > 0 ? 'postFlop' : 'preFlop'
}

export function getGameTitleInit(this: TableConnector) {
  const gameTitle = {
    1: "Hold'em",
    2: "PLO",
    17: "5 PLO",
    18: "Texas 6+"
  }

  return gameTitle[this.gameId]
}

// Init methods -------------------->
