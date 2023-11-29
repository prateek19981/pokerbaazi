import { ErrorHandler, TableConnector } from '@services'
import { CARD_SUITS, FLOP_STATE } from '@constants'

function getCardRank(this: TableConnector, rank: string) {
  if (rank === '11') return 'J'
  else if (rank === '12') return 'Q'
  else if (rank === '13') return 'K'
  else if (rank === '14') return 'A'
  else {
    ErrorHandler.log(`Not found rank in SpectatorResponse: ${JSON.stringify({ rank })}`)
    return null
  }
}

function getCardSuit(this: TableConnector, suit: string) {
  if (suit === CARD_SUITS.HEART) return 'H'
  else if (suit === CARD_SUITS.SPADE) return 'S'
  else if (suit === CARD_SUITS.CLUB) return 'C'
  else if (suit === CARD_SUITS.DIAMOND) return 'D'
  else {
    ErrorHandler.log(`Not found suit in SpectatorResponse: ${JSON.stringify({ suit })}`)
    return null
  }
}

function getUserCaption(this: TableConnector, user: any) {
  if ((this.parseInt(user.status) === 1 || this.parseInt(user.status) === -1) && !this.isTourney) {
    return 'waitingForBlinds'
  } else if (this.parseBool(user.userFold)) {
    return 'fold'
  } else if (this.parseBool(user.userAction)) {
    return this.parseString(user.userAction).toLowerCase()
  } else if (this.parseBool(user.sb)) {
    return 'sb'
  } else if (this.parseBool(user.bb)) {
    return 'bb'
  } else if (this.parseBool(user.straddle)) {
    return 'straddle'
  } else if (this.parseBool(user.isSitOut)) {
    return 'sitOut'
  } else {
    return 'none'
  }
}

function getFormattedCards(this: TableConnector, cards: any) {
  const result = []

  if (cards) {
    cards.split('~').toString().split(',').forEach(item => {

      item = this.parseString(item)

      if (item === 'card_back') {
        result.push('CB')
      } else if (item === '0' || item === '1') {
      } else if (item === 'null') {
        result.push(null)
      } else {
        const cardsSplitted = item.split('_')
        const cardSuit = getCardSuit.call(this, this.parseString(cardsSplitted[0]))
        const cardRank = this.parseInt(cardsSplitted[1]) > 10 ? getCardRank.call(this, this.parseString(cardsSplitted[1])) : this.parseString(cardsSplitted[1])
        result.push(cardRank + cardSuit)
      }
    })
  }

  return result
}

function getUserSeatInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { seats: [], gameHandId: null, timestamp: 0 }

  if (source.details) {
    const userInfo: any = Object.values(source.details)

    for (const user of userInfo) {
      const seatId = this.parseInt(user.tableIndex)

      if (seatId === -1) continue

      const state = getUserCaption.call(this, user)

      const userCards = this.parseString(user.playersCards)
      const cards = getFormattedCards.call(this, userCards)
      const location = user.state && user.state !== 'none'
        ? this.parseString(user.state)
        : ''
      result.seats.push({
        userId: this.parseInt(user.userId),
        avatarId: this.parseInt(user.avatarNumber),
        username: this.parseString(user.userName)?.trim() || 'Anon',
        stake: this.parseFloat(user.tempBetBalance),
        level: this.parseString(user.tierLevelName),
        device: this.parseString(user.deviceType),
        isOnFire: this.parseBool(user.isOnFire),
        location,
        seatId,
        state,
        cards
      })
    }
  }

  result.gameHandId = this.parseInt(source.playGroupId)
  result.timestamp = source.timestamp
  return result
}

function getGameStateInfo(this: TableConnector, response: any) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const source = response.classObj
  let userSeatId = -1
  let userInGame = false

  if (source.details) {
    const userInfo: any = Object.values(source.details)
    const user = userInfo.find(user => this.parseInt(user.userId) === this.parseInt(session.USER_ID))
    if (user) {
      userSeatId = this.parseInt(user.tableIndex)
      userInGame = this.isTourney
    }
  }

  return {
    gameTotalPotAmount: this.parseInt(source.totalPotAmount),
    gameOptionAutoReBuyChecked: this.parseBool(source.autoRebuyChecked),
    gameOptionAutoDoubleReBuyChecked: this.parseBool(source.autoDoubleRebuyChecked),
    gameOptionAutoAddOnChecked: this.parseBool(source.autoAddonChecked),
    gameLevel: this.parseInt(source.level),
    gameSmallBlind: this.parseInt(source.smallBlind),
    gameBigBlind: this.parseInt(source.bigBlind),
    anteAmount: this.parseInt(source.ante),
    flopState: FLOP_STATE.PRE_FLOP,
    userInGame,
    userSeatId
  }
}

function getUserSeatId(this: TableConnector, response: any) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const source = response.classObj
  const userInfo: any[] = Object.values(source.details || { })
  const user = userInfo.find(user => this.parseInt(user.userId) === session.USER_ID)
  if (user) {
    return this.parseInt(user.tableIndex)
  }

  return null
}

function getDealCardsInfo(this: TableConnector, response: any, userInGame: boolean) {
  const result = { userSeats: [], userCards: [], userSeatId: -1, timestamp: 0 }
  const userSeatId = getUserSeatId.call(this, response)
  const { seats } = getUserSeatInfo.call(this, response)

  const userCards = seats.find(user => user.seatId === userSeatId)?.cards

  result.userCards = (userInGame && userCards?.length) ? userCards : []
  result.userSeatId = userSeatId
  result.userSeats = seats
  result.timestamp = response.classObj.timestamp

  return result
}

function getBetChipsInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { betChipsInfo: [], timestamp: 0 }

  if (source.details) {

    const userInfo: any = Object.values(source.details)

    for (const user of userInfo) {
      const amount = parseFloat(user.betAmount)
      const seatId = parseInt(user.tableIndex)
      const balance = parseFloat(user.tempBetBalance)
      if (amount) {
        result.betChipsInfo.push({ seatId, amount, balance })
      }
    }
  }

  result.timestamp = source.timestamp
  return result
}

function getDealerSeatIdInfo(this: TableConnector, response: any) {
  const source = response.classObj

  if (source.details) {
    const userInfo: any = Object.values(source.details)
    for (const user of userInfo) {
      if (this.parseBool(user.d)) {
        return this.parseInt(user.tableIndex)
      }
    }
  }

  return 0
}

function getUserState(this: TableConnector, response: any) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const source = response.classObj
  const result = { isFolded: false, isSitOut: false }

  if (source.details) {
    const userInfo: any = Object.values(source.details)
    const user = userInfo.find(user => this.parseInt(user.userId) === this.parseInt(session.USER_ID))
    if (user) {
      if (user.isSitOut) {
        result.isSitOut = true
      }
      if (user.userFold) {
        result.isFolded = true
      }
    }
  }

  return result
}

function getTotalPotInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { gameTotalPotAmount: 0, timestamp: 0 }

  result.gameTotalPotAmount = this.parseFloat(source.totalPotAmount)
  result.timestamp = source.timestamp

  return result
}

function getBountyInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { seats: [], timestamp: 0 }

  const userInfo = source?.details

  if (userInfo) {
    for (const id in userInfo) {
      const user = userInfo[id]
      const seatId = this.parseInt(user.tableIndex)
      if (seatId === -1) continue

      result.seats.push({
        showBounty: this.parseBool(user.showBountyDetails),
        bountyAmount: this.parseInt(user.bountyAmount),
        seatId
      })
    }
  }

  result.timestamp = source.timestamp

  return result
}

function getDealMakingInfo(this: TableConnector, response: any) {
  const source = response.classObj
  return {
    timestamp: null,
    isDealMaking: this.parseBool(source.isDealMaking)
  }
}

function getTimerTournamentDetails(this: TableConnector, response: any) {
  const source = response.classObj
  return {
    timerTournamentRemainingMinutes: this.parseInt(source.timerTournamentRemaingMinutes),
    timerTournamentRemainingLevel: this.parseInt(source.timerTournamentRemaingLevel)
  }
}

function getFinalTableDetails(this: TableConnector, response: any) {
  const source = response.classObj
  const result: any = { isFinalTable: false }
  result.isFinalTable = this.parseBool(source.finalTable)
  result.timestamp = source.timestamp

  return result
}

function getFreeRollTourneyDetails(this: TableConnector, response: any) {
  const source = response.classObj
  return {
    timestamp: null,
    isFreeRollTourney: this.parseBool(source.freeRollTournament)
  }
}

function processSpectatorDetails(this: TableConnector, response: any) {
  const gameState: any = { }
  const dealerState: any = { }
  const gameSplitPots: any = { }
  const bountyHide: any = { }
  const details: any = { }
  const tourneyMessageHideState: any = { }

  const userSeats = getUserSeatInfo.call(this, response)
  const betChips = getBetChipsInfo.call(this, response)
  const dealSeatId = getDealerSeatIdInfo.call(this, response)
  const totalPot = getTotalPotInfo.call(this, response)
  const bountyDetails = getBountyInfo.call(this, response)
  const dealMakingInfo = getDealMakingInfo.call(this, response)
  const finalTableDetails = getFinalTableDetails.call(this, response)
  const freeRollTourneyDetail = getFreeRollTourneyDetails.call(this, response)
  const shiftSeats = { userSeatId: null, timestamp: 0 }
  const handId = { timestamp: null, message: '' }

  const { isFolded, isSitOut } = getUserState.call(this, response)

  const { userInGame, userSeatId, flopState, gameTotalPotAmount, gameLevel, gameSmallBlind, gameBigBlind, anteAmount } = getGameStateInfo.call(this, response)

  const dealCards = getDealCardsInfo.call(this, response, userInGame)

  const { timerTournamentRemainingMinutes, timerTournamentRemainingLevel } = getTimerTournamentDetails.call(this, response)

  gameState.userSeatId = userSeatId
  gameState.userInGame = userInGame
  gameState.flopState = flopState
  gameState.gameTotalPotAmount = gameTotalPotAmount
  gameState.userSeats = userSeats.seats
  gameState.isFolded = isFolded
  gameState.isSitOut = isSitOut
  gameState.gameLevel = gameLevel
  gameState.isDealMaking = dealMakingInfo.isDealMaking
  gameState.isFreeRollTourney = freeRollTourneyDetail.isFreeRollTourney
  gameState.isChatBlocked = this.parseBool(response.classObj.chatBlocked)
  gameState.isHandFinished = false

  details.timerTournamentRemainingMinutes = timerTournamentRemainingMinutes
  details.timerTournamentRemainingLevel = timerTournamentRemainingLevel
  details.gameSmallBlind = gameSmallBlind
  details.gameBigBlind = gameBigBlind
  details.anteAmount = anteAmount
  details.timestamp = response.classObj.timestamp

  gameState.timestamp = response.classObj.timestamp

  dealerState.dealSeatId = dealSeatId
  dealerState.timestamp = response.classObj.timestamp

  gameSplitPots.gamePots = [this.parseFloat(response.classObj.totalAnteAmount)]
  gameSplitPots.timestamp = response.classObj.timestamp

  bountyHide.timestamp = response.classObj.timestamp

  tourneyMessageHideState.isFinalBubble = true
  tourneyMessageHideState.timestamp = null

  shiftSeats.userSeatId = userSeatId
  shiftSeats.timestamp = response.classObj.timestamp

  handId.message = userSeats.gameHandId ? `New Hand: ${userSeats.gameHandId}` : ''

  // Data events
  this.gameState.setState(gameState)
  this.gameState.updateGameState('table-bet-chips', betChips)

  if (this.isTourney) {
    this.gameState.setState(details) // In tournaments blinds keep updating after some regular interval
  }

  // Animation events
  if (this.isTourney && gameSplitPots?.gamePots[0]) {
    this.fireAnimationEvent('table-move-chips-update-pot-amounts', gameSplitPots)
  }

  if (userSeatId !== null && userSeatId !== -1 && !gameState.userInGame) {
    this.fireAnimationEvent('table-shift-seats', shiftSeats)
  }

  // Show/Hide deal
  if (this.isTourney) {
    if (dealMakingInfo.isDealMaking) {
      this.fireAnimationEvent('table-deal-making-action-show', dealMakingInfo)
    } else {
      this.fireAnimationEvent('table-deal-making-action-hide', dealMakingInfo)
    }
  }

  if (finalTableDetails.isFinalTable) {
    this.gameState.updateGameState('table-final-table', finalTableDetails)
    this.fireAnimationEvent('table-final-table', finalTableDetails)
  }

  // Show/hide bounty in tourneys
  if (this.isTourney) {
    this.fireAnimationEvent('table-bounty-show', bountyDetails)
    this.fireAnimationEvent('table-details-set-data', details)
  }

  this.fireAnimationEvent('table-player-init', userSeats)
  this.fireAnimationEvent('table-dealer-show', dealerState)
  this.fireAnimationEvent('table-player-balance', betChips)
  this.fireAnimationEvent('table-move-chips-bet-chips', betChips)
  this.fireAnimationEvent('table-deal-cards-deal-cards', dealCards)
  this.fireAnimationEvent('table-move-chips-update-total-pot-amount', totalPot)
  this.fireAnimationEvent('table-tourney-message-hide', tourneyMessageHideState)
  this.fireAnimationEvent('table-zoom-update-hand-id', handId)

}

export default {
  responseHandlers: [{
    triggerAction: 'SpectatorResponse',
    processMethod: processSpectatorDetails
  }]
}
