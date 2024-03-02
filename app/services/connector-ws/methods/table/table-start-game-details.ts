import { ErrorHandler, TableConnector } from '@services'
import { CARD_SUITS, FLOP_STATE } from '@constants'

function getCardRank(this: TableConnector, rank: string) {
  if (rank === '11') return 'J'
  else if (rank === '12') return 'Q'
  else if (rank === '13') return 'K'
  else if (rank === '14') return 'A'
  else {
    ErrorHandler.log(`Not found rank in StartGameResponse: ${JSON.stringify({ rank })}`)
    return null
  }
}

function getCardSuit(this: TableConnector, suit: string) {
  if (suit === CARD_SUITS.HEART) return 'H'
  else if (suit === CARD_SUITS.SPADE) return 'S'
  else if (suit === CARD_SUITS.CLUB) return 'C'
  else if (suit === CARD_SUITS.DIAMOND) return 'D'
  else {
    ErrorHandler.log(`Not found suit in StartGameResponse: ${JSON.stringify({ suit })}`)
    return null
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

function getUserCaption(this: TableConnector, user: any) {
  if ((this.parseInt(user.status) === 1 || this.parseInt(user.status) === -1) && !this.isTourney) {
    return 'waitingForBlinds'
  } else if (this.parseBool(user.userFold)) {
    return 'fold'
  } else if (this.parseString(user.userAction)) {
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

function getPostBlindInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { gamePostBlind: false, showPostBlindCheckbox: false, timestamp: null }

  if (this.parseBool(source.autoPostBB) || this.parseInt(source.autoPostBB) === 0) {
    if (source && source.details) {

      const userDetails: any = Object.values(source.details)
      const userId = this.parseInt(source.userId)
      const autoPostBB = this.parseInt(source.autoPostBB)
      const numberOfPlayersPlaying = this.parseInt(userDetails.length)

      const user = userDetails.find(user => this.parseInt(user.userId) === userId)
      if (user) {
        const status = this.parseInt(user.status)
        if (!this.parseBool(user.isSitOut) && autoPostBB === 1 && (status === 1 || (!this.parseBool(user.playersCards) && numberOfPlayersPlaying > 2))) {
          result.gamePostBlind = true
          result.showPostBlindCheckbox = true
        } else if (!this.parseBool(user.isSitOut) && status === 1 && (!autoPostBB || autoPostBB === 2)) {
          result.showPostBlindCheckbox = true
        }
      }
    }
  }

  return result
}

function getGameStateInfo(this: TableConnector, response: any) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const source = response.classObj

  const result = {
    userSeatId: null,
    handStrength: null,
    isChatBlocked: false,
    flopState: FLOP_STATE.PRE_FLOP,
    userSeated: this.parseBool(source.playerInGame),
    userInGame: this.parseBool(source.playing),
    gameTotalPotAmount: this.parseFloat(source.totalPotAmount),
    gameLevel: this.parseInt(source.level),
    sitOutNextHand: this.parseBool(source.sitOutCheckBox?.sitOutNextHand),
    isAutoSitout: this.parseBool(source.autoBurstSitOut),
    availableExtraTime: this.parseInt(source.availableExtraTime),
    gameSmallBlind: this.parseInt(source.smallBlind),
    gameBigBlind: this.parseInt(source.bigBlind),
    anteAmount: this.parseInt(source.ante),
  }

  if (source.details) {
    const userInfo: any = Object.values(source.details)
    const user = userInfo.find(user => this.parseInt(user.userId) === this.parseInt(session.USER_ID))
    if (user) {
      result.userSeatId = this.parseInt(user.tableIndex)
      result.isChatBlocked = this.parseBool(user.chatBlocked)
    }
  }

  return result
}

function getUserSeatInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { seats: [], gameHandId: null, timestamp: 0 }

  if (source.details) {
    const details = { ...source.cloneDetails, ...source.details }
    const userInfo: any = Object.values(details)
    for (const user of userInfo) {
      const seatId = this.parseInt(user.tableIndex)
      // We're getting wrong values for isKYCComplete in the details object and the correct values in cloneDetails
      // Need to be fixed from backend later. For now, fetching isKYCComplete from cloneDetails
      const cloneUser: any = Object.values(source.cloneDetails).filter((clone: any) => clone?.userId === user.userId)

      if (seatId === -1) continue // Server send us spectator data also, so not considering spectator data

      const state = getUserCaption.call(this, user)
      const cards = getFormattedCards.call(this, this.parseString(user.playersCards))
      const location = user.state && user.state !== 'none'
        ? this.parseString(user.state)
        : ''
      result.seats.push({
        seatId,
        userId: this.parseInt(user.userId),
        avatarId: this.parseInt(user.avatarNumber),
        username: this.parseString(user.userName)?.trim() || 'Anon',
        stake: this.parseFloat(user.tempBetBalance),
        level: this.parseString(user.tierLevelName),
        device: this.parseString(user.deviceType),
        isOnFire: this.parseBool(user.isOnFire),
        isSitOut: this.parseBool(user.isSitOut),
        location,
        state,
        cards,
        isKycComplete: cloneUser[0].isKYCComplete ? 1 : 0
      })
    }
  }

  result.gameHandId = this.parseInt(source.playGroupId)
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

function getUserSeatId(this: TableConnector, response: any) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const source = response.classObj
  const userInfo: any[] = Object.values(source.details || {})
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

  if (this.isTourney && userInfo) {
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

function processStartGame(this: TableConnector, response: any) {
  const gameState: any = { }
  const dealerState: any = { }
  const gameSplitPots: any = { }
  const bountyHide: any = { }
  const extraTime: any = { }
  const hideState: any = { }
  const tourneyMessageHideState: any = { }
  const userSeatedState: any = { }
  const details: any = { }
  const handId = { timestamp: null, message: '' }

  const userSeats = getUserSeatInfo.call(this, response)
  const dealSeatId = getDealerSeatIdInfo.call(this, response)
  const betChips = getBetChipsInfo.call(this, response)
  const totalPot = getTotalPotInfo.call(this, response)
  const postBlinds = getPostBlindInfo.call(this, response)
  const bountyDetails = getBountyInfo.call(this, response)
  const dealMakingInfo = getDealMakingInfo.call(this, response)
  const finalTableDetails = getFinalTableDetails.call(this, response)
  const freeRollTourneyDetail = getFreeRollTourneyDetails.call(this, response)

  const { isFolded, isSitOut } = getUserState.call(this, response)

  const {
    userSeated,
    userInGame,
    userSeatId,
    flopState,
    gameTotalPotAmount,
    gameLevel,
    handStrength,
    sitOutNextHand,
    isAutoSitout,
    availableExtraTime,
    gameSmallBlind,
    gameBigBlind,
    anteAmount,
    isChatBlocked
  } = getGameStateInfo.call(this, response)

  const dealCards = getDealCardsInfo.call(this, response, userInGame)

  const { timerTournamentRemainingMinutes, timerTournamentRemainingLevel } = getTimerTournamentDetails.call(this, response)

  const reJoinState = {
    isAutoSitout,
    timestamp: null
  }

  const shiftSeats = { userSeatId: null, timestamp: 0 }

  gameState.userSeatId = userSeatId
  gameState.userSeated = userSeated
  gameState.userInGame = userInGame
  gameState.isFolded = isFolded
  gameState.isSitOut = isSitOut
  gameState.flopState = flopState
  gameState.gameTotalPotAmount = gameTotalPotAmount
  gameState.userSeats = userSeats.seats
  gameState.sitOutNextHand = sitOutNextHand
  gameState.gameLevel = gameLevel
  gameState.handStrength = handStrength
  gameState.timestamp = null
  gameState.isDealMaking = dealMakingInfo.isDealMaking
  gameState.isFreeRollTourney = freeRollTourneyDetail.isFreeRollTourney
  gameState.isChatBlocked = isChatBlocked
  gameState.isHandFinished = false

  details.timerTournamentRemainingMinutes = timerTournamentRemainingMinutes
  details.timerTournamentRemainingLevel = timerTournamentRemainingLevel
  details.gameSmallBlind = gameSmallBlind
  details.gameBigBlind = gameBigBlind
  details.anteAmount = anteAmount
  details.timestamp = null

  dealerState.dealSeatId = dealSeatId
  dealerState.timestamp = response.classObj.timestamp

  gameSplitPots.gamePots = [this.parseFloat(response.classObj.totalAnteAmount)]
  gameSplitPots.timestamp = response.classObj.timestamp

  hideState.timestamp = null

  tourneyMessageHideState.timestamp = null

  extraTime.availableExtraTime = availableExtraTime
  extraTime.timestamp = response.classObj.timestamp

  userSeatedState.userSeated = userSeated

  bountyHide.timestamp = response.classObj.timestamp

  shiftSeats.userSeatId = userSeatId
  shiftSeats.timestamp = response.classObj.timestamp

  handId.message = userSeats.gameHandId ? `New Hand: ${userSeats.gameHandId}` : ''

  // Data events
  this.gameState.updateGameState('table-bet-chips', betChips)
  this.gameState.setState(gameState)

  if (this.isTourney) {
    this.gameState.setState(details) // In tournaments blinds keep updating after some regular interval
  }

  // Animation events
  this.fireAnimationEvent('table-user-seated', userSeatedState)

  if (this.isTourney && gameSplitPots?.gamePots[0]) {
    this.fireAnimationEvent('table-move-chips-update-pot-amounts', gameSplitPots)
  }

  if (userSeatId !== null && userSeatId !== -1) {
    this.fireAnimationEvent('table-shift-seats', shiftSeats)
  }
  this.fireAnimationEvent('table-player-init', userSeats)
  this.fireAnimationEvent('table-dealer-show', dealerState)
  this.fireAnimationEvent('table-player-balance', betChips)
  this.fireAnimationEvent('table-move-chips-bet-chips', betChips)
  this.fireAnimationEvent('table-deal-cards-deal-cards', dealCards)
  this.fireAnimationEvent('table-move-chips-update-total-pot-amount', totalPot)
  if (userSeats.seats?.length) {
    this.fireAnimationEvent('table-get-latest-vpip', { seats: userSeats.seats })
  }

  // Show extra timer icon
  if (userInGame) {
    this.fireAnimationEvent('table-player-extra-timer-show', extraTime)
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

  // Show/Hide deal
  if (this.isTourney) {
    if (dealMakingInfo.isDealMaking) {
      this.fireAnimationEvent('table-deal-making-action-show', dealMakingInfo)
      this.fireAnimationEvent('table-deal-making-get-data', {})
    } else {
      this.fireAnimationEvent('table-deal-making-action-hide', dealMakingInfo)
      this.fireAnimationEvent('table-deal-making-list-hide', {})
    }
  }

  // Show/Hide rejoin
  const showReJoin = isSitOut && userSeated && (!userInGame || this.isTourney)

  if (showReJoin) {
    this.fireAnimationEvent('table-player-extra-timer-hide', hideState)
    this.fireAnimationEvent('table-rejoin-show', reJoinState)
  } else {
    this.fireAnimationEvent('table-rejoin-hide', hideState)
  }

  // Show/Hide post blinds
  if (postBlinds.showPostBlindCheckbox && !this.isTourney) {
    this.fireAnimationEvent('table-post-blinds-show', postBlinds)
  } else {
    this.fireAnimationEvent('table-post-blinds-hide', hideState)
  }

  this.fireAnimationEvent('table-tourney-message-hide-bubble', tourneyMessageHideState)

  this.fireAnimationEvent('table-zoom-update-hand-id', handId)
}

export default {
  responseHandlers: [{
    triggerAction: 'StartGameResponse',
    processMethod: processStartGame
  }]
}
