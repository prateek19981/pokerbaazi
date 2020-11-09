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

export function getGameVariant(gameId: string) {
  const gameVariantLabels = [
    { key: '1', title: 'Hold\'em' },
    { key: '2', title: 'PLO' },
    { key: '17', title: '5 PLO' },
    { key: '18', title: 'Texas 6+' }
  ]

  const label = gameVariantLabels.find((item) => item.key === gameId)
  return label ? label.title : ''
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
  const data = {
    allSeatsInfo: {},
    timestamp: 0
  }

  if (response && response.spectators && response.spectators.details) {

    for (const user of response.spectators.details) {
      const seatId = this.parseInt(user.tableIndex)
      if (seatId === -1) continue
      const cards = this.parseString(user.playersCards)
      data.allSeatsInfo[seatId] = {
        seatId,
        balance: this.parseFloat(user.tempBetBalance),
        userName: this.parseString(user.userName),
        caption: getCaption.call(this, user),
        avatarId: this.parseInt(user.avatarNumber),
        playerId: this.parseInt(user.userId),
        level: this.parseString(user.tierLevelName),
        cards: splitCardsUtil.call(this, cards)
      }
    }

    data.timestamp = this.parseInt(response.timestamp)
  }

  return data
}

export function getTableChipsDetails(this: TableConnector, response: any) {
  const data = {
    chipsInfo: [],
    timestamp: 0
  }

  if (response && response.details) {
    Object.keys(response.details).forEach(key => {
      if (this.parseFloat(response.details[key].betAmount)) {
        data.chipsInfo[key] = {
          seatId: this.parseInt(response.details[key].tableIndex),
          amount: this.parseFloat(response.details[key].betAmount)
        }
      }
    })

    data.timestamp = this.parseInt(response.timestamp)
  }

  return data
}

export function flopValueHandler(this: TableConnector, response: any) {
  const data: any = { timestamp: 0, flopValue: 'preFlop' }

  if (response) {
    data.timestamp = this.parseInt(response.timestamp)
  }

  return data
}

export function getUserActionDetails(this: TableConnector, response: any) {
  const data = {
    seatId: -1,
    lastUserTurnAction: '',
    balance: 0,
    betAmount: 0,
    userName: ''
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
  const data: any = { timestamp: 0 }

  if (response) {
    if (this.parseInt(response.totalTimerValue) !== this.parseInt(response.timeCounter)) return null
    data.seatId = this.parseString(response.tableIndex)
    data.totalValue = this.parseFloat(response.totalTimerValue)
    data.timerName = getTimerName.call(this, response)
    data.time = this.parseString(response.timeCounter)
    if (this.parseBool(response.playing)) data.userTurnOptions = getUserTurnOptions.call(this, response)
    data.timestamp = this.parseInt(response.timestamp)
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
  if (response) {
    return {
      seatId: this.parseInt(response.tableIndex),
      betAmount: this.parseFloat(response.betAmount),
      balance: this.parseFloat(response.tempBetBalance)
    }
  }

  return {}
}

export function getPotInfo(this: TableConnector, response: any) {
  const data = {
    totalPotAmount: 0,
    potAmountList: [],
    timestamp: 0
  }

  if (response) {
    data.totalPotAmount = this.parseFloat(response.potAmount)
    data.potAmountList = Object.values(response.potBetOrder || {}).map(pot => this.parseInt(pot))
    data.potAmountList = Object.values(response.potBetOrderRit || {}).map(pot => this.parseInt(pot))
    data.timestamp = this.parseInt(response.timestamp)
  }

  return data
}

export function getWaitingList(this: TableConnector, response: any) {
  return {
    waitingListUserIds: response.waitingListUserId.map(item => this.parseInt(item)),
    waitingListEnabled: this.parseBool(response.waitingListButton)
  }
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
    const userDetails = response.spectators.details
    const userId = this.parseInt(response.userId)
    const autoPostBB = this.parseInt(response.autoPostBB)
    const numberOfPlayersPlaying = this.parseInt(Object.values(userDetails).length)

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
    const playerNotes = {}
    const playersInfo: any = Object.entries(response.players)
    for (const [key, value] of playersInfo) {
      playerNotes[key] = {
        color: this.parseString(value.color),
        date: this.parseString(value.date),
        message: this.parseString(value.message),
        name: this.parseString(value.name)
      }
    }

    // FIXME: Should we use getId function here also on tranforming 'id' param?

    const res: any = {
      id: {
        gameId: this.parseInt(response.gameId),
        tableId: this.parseInt(response.roomId),
      },
      seatId: this.parseInt(response.tableIndex),
      isSeated: this.parseInt(response.tableIndex) !== -1,
      isPlaying: this.parseBool(response.playing),
      dealerSeatId: getDealerSeatId.call(this, response),
      bigBlind: this.parseInt(response.bigBlind),
      smallBlind: this.parseInt(response.smallBlind),
      numberOfSeats: this.parseInt(response.maxPlayers),
      gameVariant: getGameVariant(this.parseString(response.gameId)),
      isAnonymous: this.parseBool(response.anonymousTable),
      ritCheckBox: this.parseBool(response.ritCheckBox),
      playerHandTime: this.parseString(response.playerHandTime),
      antiBankingTime: this.parseString(response.antiBankingTime),
      numberOfCards: getNumberOfCards.call(this, response.gameId),
      playerNotes
    }

    if (this.parseBool(response.autoPostBB) || this.parseInt(response.autoPostBB) === 0) { res.postBlindStatus = getPostBlindStatus.call(this, response) }

    if (response.spectators.details) {
      const spectators: any = Object.values(response.spectators.details)
      for (const users of spectators) {
        if (this.parseBool(users.sb)) res.smallBlindSeatId = this.parseInt(users.tableIndex)
        if (this.parseBool(users.bb)) res.bigBlindSeatId = this.parseInt(users.tableIndex)
      }
    } else {
      res.smallBlindSeatId = -1
      res.bigBlindSeatId = -1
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
      const amount = parseInt(chipsInfoResponse[key].betAmount)
      const seatId = parseInt(chipsInfoResponse[key].tableIndex)
      if (amount) chipsInfoResult[key] = { seatId, amount }
    })

    return chipsInfoResult
  }

  return null
}

export function getSitOutDetails(this: TableConnector, response: any) {
  if (response && response.sitOutCheckBox) {
    return {
      sitOutMap: {
        sitOutAll: this.parseBool(response.sitOutAll),
        sitOutTourney: this.parseBool(response.sitOutTourney),
        sitOutNextHand: this.parseBool(response.sitOutNextHand),
        sitOutNextBB: this.parseBool(response.sitOutNextBB),
        sitOutCash: this.parseBool(response.sitOutCash)
      }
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
        if (parseInt(user.status) === 0 && !this.parseBool(user.userFold) && !this.parseBool(user.isSitOut)) {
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

    result.seatId = this.parseString(source.tableIndex)
    result.totalValue = this.parseInt(source.totalTimerValue)
    result.timerName = getTimerName.call(this, source)
    result.time = this.parseInt(source.timeCounter)

    if (this.parseBool(source.playing))
      result.userTurnOptions = getUserTurnOptions.call(this, source)

    return result
  }

  return null
}

export function getStaticBackCards(this: TableConnector, response: any) {
  if (response.timerResponse)
    return null

  if (response && response.spectators && response.spectators.details) {
    const source = response.spectators.details
    const seatIndices = []
    const userInfo: any = Object.values(response)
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

export function getWinnerInfo(this: TableConnector, response: any) {
  if (!response || !response.winnerResponse) return null
  const data: any = { timestamp: 0 }

  function getHandRankAndInfo(this: TableConnector, identifier) {
    if (response.winType) {
      const winType = this.parseString(response.winType)
      if (winType.indexOf('|') === -1) return winType
      else {
        const split = winType.split('|')
        return identifier === 'handRank' ? split[0] : split[1]
      }
    }

    return ''
  }

  function getUserCards(this: TableConnector, userId, response) {
    let res: string[] = []
    const userInfo: any = Object.values(response.spectators.details)

    for (const user of userInfo) {
      if (this.parseInt(user.userId) === userId) {
        res = splitCardsUtil.call(this, user.playersCards)
      }
    }

    return res
  }

  function getWinType(this: TableConnector,) {
    if (response.winType) {
      const winType = this.parseString(response.winType)
      if (winType.indexOf('|') === -1) return this.parseString(winType)
      else {
        return winType.split('|')[1]
      }
    }

    return ''
  }

  function getWinAmountFromPot(this: TableConnector,) { return response.winAmountNoRake && response.winAmountNoRake.split('|') }

  function getUserBalance(this: TableConnector, seatId) {
    if (response.spectators.details) {
      const userDetails: any = Object.values(response.spectators.details)
      for (let i = 0; i < userDetails.length; i++) {
        if (this.parseInt(userDetails[i].tableIndex) === this.parseInt(seatId)) {
          return this.parseFloat(userDetails[i].tempBetBalance)
        }
      }
    }

    return {}
  }

  function getActualWinAmount(this: TableConnector) { return this.parseString(response.gameProfit) && this.parseString(response.gameProfit).split('|') }

  const winnerDataList = []
  const winnerList = []
  const winningUserId = this.parseString(response.userId).split('|')
  winningUserId.map((id, index) => {
    const profit = getActualWinAmount.call(this)[index] ? getActualWinAmount.call(this)[index] : getActualWinAmount.call(this)[0]
    const seatId = getSeatId.call(this, this.parseInt(id), response)
    winnerList.push({
      seatId,
      balance: getUserBalance.call(this, seatId),
      userBestHand: {
        userCards: getUserCards.call(this, this.parseInt(id), response),
        tableCards: response.dealerWinCards ? getBestHandOrTableCards.call(this, response, 'tableCards') : [],
        bestHandCards: response.dealerCards ? getBestHandOrTableCards.call(this, response, 'bestHandCards') : [],
        handRank: getHandRankAndInfo.call(this, 'handRank'),
        handInfo: getHandRankAndInfo.call(this, 'handInfo'),
      },
      winAmountFromPot: getWinAmountFromPot.call(this)[index],
      actualWinAmount: Math.round((this.parseInt(Math.abs(profit)) + Number.EPSILON) * 100) / 100,
    })
  })

  winnerDataList.push({
    potId: 0,
    potAmount: this.parseFloat(response.potAmount),
    potAmountAfterRake: this.parseFloat(response.winAmount),
    winnerDetails: {
      winnerList: winnerList,
      kickerCards: [],
      winnersHandInfo: getWinType.call(this)
    }
  })

  data.winnerInfo = []
  winnerDataList.forEach(potWinnerDetails => {
    potWinnerDetails.winnerDetails.winnerList.forEach(user => {
      data.winnerInfo.push({
        seatId: this.parseInt(user.seatId),
        profit: this.parseFloat(user.actualWinAmount),
        winAmount: this.parseFloat(user.winAmountFromPot),
        balance: this.parseFloat(user.balance),
        winnerHandInfo: this.parseString(potWinnerDetails.winnerDetails.winnersHandInfo),
        userCards: user.userBestHand.userCards ? user.userBestHand.userCards : [],
        bestHandCards: user.userBestHand.bestHandCards ? user.userBestHand.bestHandCards : [],
        winCards: user.userBestHand.tableCards ? user.userBestHand.tableCards : [],
      })
    })
  })

  data.rit = this.parseBool(response.runItTwice)
  data.timestamp = this.parseInt(response.timestamp)
  return data
}

export function getWinnerBalance(this: TableConnector, response) {
  const data: any = { timestamp: 0, seatInfo: [] }

  if (response && response.winnerResponse) {
    const indices = this.parseBool(response.tableIndex) && this.parseString(response.tableIndex).split('|')
    if (indices) {
      const winnerInfo: any = Object.values(response.spectators.details)
      for (const winner of winnerInfo) {
        if (indices.indexOf(this.parseString(winner.tableIndex)) !== -1) {
          data.seatInfo.push({
            seatId: this.parseInt(winner.tableIndex),
            amount: this.parseFloat(winner.tempBetBalance)
          })
        }
      }
    }

    data.timestamp = this.parseInt(response.timestamp)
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

    data.timestamp = this.parseInt(response.timestamp)
  }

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

export function getOpenCards(this: TableConnector, response) {
  const data: any = { timestamp: 0, cards: [] }
  if (response && response.winnerResponse) {
    const { userCards } = getAutoMuckCards.call(this, response)
    const { winnerInfo } = getWinnerInfo.call(this, response)
    const showCards = getUserShowCards.call(this, response)

    winnerInfo.forEach(info => {
      data.cards.push({
        seatId: this.parseInt(info.seatId),
        userCards: info.userCards,
        winCards: info.winCards
      })
    })

    userCards.forEach(info => {
      data.cards.push({
        seatId: this.parseInt(info.seatId),
        userCards: info.userCards,
        winCards: []
      })
    })

    showCards && showCards.forEach(info => {
      data.cards.push({
        seatId: this.parseInt(info.seatId),
        userCards: info.cards,
        winCards: []
      })
    })

    data.timestamp = this.parseInt(response.timestamp)
  }

  return data
}
