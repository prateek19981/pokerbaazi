import { translate } from '@translate'
import { CARD_SUITS, COIN_TYPE, FLOP_STATE, GAME_ID, NUMBER_OF_CARDS, TOURNEY_MESSAGES } from '@constants'
import { Logger, ErrorHandler } from '@services'
import { TableConnector } from '../../connector'
import { WinnerPopupType } from '../../../../screens/poker-tables/poker-modals/poker-modal-winner-popup/poker-modal-winner-popup.types'
import { topRanks } from '@screens'
import { TourneyMessageInterface } from '../../constants'

const AUTO_HIDE_MESSAGE_TIME = 3000

function getCardRank(this: TableConnector, rank: string) {
  if (rank === '11') return 'J'
  else if (rank === '12') return 'Q'
  else if (rank === '13') return 'K'
  else if (rank === '14') return 'A'
  else {
    ErrorHandler.log(`Not found rank in init: ${JSON.stringify({ rank })}`)
    return null
  }
}

function getCardSuit(this: TableConnector, suit: string) {
  if (suit === CARD_SUITS.HEART) return 'H'
  else if (suit === CARD_SUITS.SPADE) return 'S'
  else if (suit === CARD_SUITS.CLUB) return 'C'
  else if (suit === CARD_SUITS.DIAMOND) return 'D'
  else {
    ErrorHandler.log(`Not found suit in init: ${JSON.stringify({ suit })}`)
    return null
  }
}

function getUserCaption(this: TableConnector, user: any, flopState: keyof typeof FLOP_STATE) {
  if ((this.parseInt(user.status) === 1 || this.parseInt(user.status) === -1) && !this.isTourney) {
    return 'waitingForBlinds'
  } else if (this.parseBool(user.userFold)) {
    return 'fold'
  } else if (this.parseBool(user.userAction)) {
    return this.parseString(user.userAction).toLowerCase()
  } else if (this.parseBool(user.sb) && flopState === FLOP_STATE.PRE_FLOP) {
    return 'sb'
  } else if (this.parseBool(user.bb) && flopState === FLOP_STATE.PRE_FLOP) {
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
        const cardRank = this.parseInt(cardsSplitted[1]) > 10
          ? getCardRank.call(this, this.parseString(cardsSplitted[1]))
          : this.parseString(cardsSplitted[1])
        result.push(cardRank + cardSuit)
      }
    })
  }

  return result
}

function getOpenCardsInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const cards = []

  if (source.spectators) {
    const ritCards = getFormattedCards.call(this, this.parseString(source.spectators?.dealerCardsRit))
    const nonRitCards = getFormattedCards.call(this, this.parseString(source.spectators?.dealerCards))

    if (nonRitCards) {
      cards.push(...nonRitCards)
      const cardsString = cards.join(',')
      if (nonRitCards.length === 5) {
        ritCards.forEach((ritCard) => {
          if (cardsString.includes(ritCard)) {
            cards.push(null)
          } else {
            cards.push(ritCard)
          }
        })
      }
    }

  }

  return cards
}

function getFlopStateInfo(this: TableConnector, response: any) {
  const openCards = getOpenCardsInfo.call(this, response)
  return openCards.length > 0 ? FLOP_STATE.POST_FLOP : FLOP_STATE.PRE_FLOP
}

function getUserSeatInfo(this: TableConnector, response: any) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const source = response.classObj
  const result = { seats: [], timestamp: 0 }

  const flopState = getFlopStateInfo.call(this, response)

  if (source.spectators && source.spectators.details) {
    const userInfo: any[] = Object.values(source.spectators.details)
    for (const user of userInfo) {
      const seatId = this.parseInt(user.tableIndex)

      if (seatId === -1) continue

      let userCards = this.parseString(user.playersCards)
      if (this.parseInt(user.userId) === session.USER_ID) {
        userCards = source.playerCards ? this.parseString(source.playerCards) : ''
      }

      const userState = getUserCaption.call(this, user, flopState)
      const state = flopState === FLOP_STATE.POST_FLOP && ['sb', 'bb'].includes(userState) ? 'none' : userState

      const stateArr = ['waitingForBlinds']
      if (this.parseInt(user.userId) !== session.USER_ID) {
        stateArr.push('fold')
      }

      const cards = stateArr.includes(userState) || (userState === 'sitOut' && !this.isTourney) ? [] : getFormattedCards.call(this, userCards)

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
        location,
        state,
        cards,
        isKycComplete: user.isKYCComplete ? 1 : 0
      })
    }
  }

  result.timestamp = source.timestamp

  return result
}

function getUserNotesInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = []

  if (source.players) {
    const userInfo: any = Object.values(source.players)
    for (const user of userInfo) {
      result.push({
        userId: this.parseInt(user.userId),
        color: this.decodeBase64(this.parseString(user.color)),
        message: this.decodeBase64(this.parseString(user.message))
      })
    }
  }
  return result
}

function getUserNotes(this: TableConnector, response: any) {
  const source = response.classObj
  const result = {}

  if (source.players) {
    const players: any = Object.values(source.players)
    for (const player of players) {
      result[this.parseInt(player.userId)] = {
        userId: this.parseInt(player.userId),
        color: this.decodeBase64(this.parseString(player.color)),
        message: this.decodeBase64(this.parseString(player.message))
      }
    }
  }
  return result
}

function getDealerSeatIdInfo(this: TableConnector, response: any) {
  const source = response.classObj

  if (source.spectators && source.spectators.details) {
    const userInfo: any = Object.values(source.spectators.details)
    for (const user of userInfo) {
      if (this.parseBool(user.d)) {
        return this.parseInt(user.tableIndex)
      }
    }
  }

  return 0
}

function getTurnInfo(this: TableConnector, response: any, currentUser: any) {
  const source = response.classObj
  Logger.info('getTurnInfo init', source)
  const timerResponse = source.timerResponse

  if (timerResponse && timerResponse.playing && timerResponse.showList && timerResponse.loggedInUserId === timerResponse.userId) {
    const result: any = {
      callAmount: null,
      fold: false,
      check: false,
      allIn: null,
      raiseMax: 0,
      raiseMin: 0,
      roundMaxBet: 0,
      totalPotAmount: 0,
      isPotOpen: false,
      gameBigBlind: 0,
      currentBetAmount: 0,
      timestamp: null,
      userBalance: currentUser?.stake || 0
    }
    const actionsValues = timerResponse.showList

    result.callAmount = this.parseFloat(source.timerResponse.callAmount)
    result.fold = this.parseBool(actionsValues.fold)
    result.check = this.parseBool(actionsValues.check)

    if (this.parseBool(actionsValues.raised)) {
      result.raiseMin = this.parseFloat(actionsValues.scrollMinVal)
      result.raiseMax = this.parseFloat(actionsValues.scrollMaxVal)
    }

    result.roundMaxBet = source.roundMaxBet
    result.totalPotAmount = source.totalPotAmount
    result.gameBigBlind = this.parseFloat(source.bigBlind) || this.gameState.gameBigBlind
    result.currentBetAmount = this.parseFloat(source.currentBetAmount ?? (result.roundMaxBet - result.callAmount))
    const flopState = getFlopStateInfo.call(this, response)
    result.isPotOpen = !!result.callAmount || this.parseBool(source.preFlopState) || flopState === FLOP_STATE.PRE_FLOP
    result.timestamp = source.timestamp
    return result

  }
  return null
}

function getTimerName(this: TableConnector, response: any) {
  const source = response.classObj

  if (source.timerResponse.extraTime) {
    return 'extraTime'
  } else if (source.timerResponse.disconnectExtraTime) {
    return 'disconnectedTime'
  } else {
    return 'turnTime'
  }
}

function getAdvanceTurnInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const timerResponse = source.timerResponse

  if (timerResponse && timerResponse.playing && timerResponse.showList && timerResponse.loggedInUserId !== timerResponse.userId) {
    const seatId = this.parseInt(timerResponse.tableIndex)
    const call = this.parseBool(timerResponse.showList.call)
    const fold = this.parseBool(timerResponse.showList.fold)
    const roundMaxBet = this.parseFloat(timerResponse.roundMaxBet)
    const advancedBetDetails = this.parseFloat(timerResponse.showList.advancedBetDetails[this.parseString(response.loggedInUserId)])
    const timestamp = source.timestamp

    return { roundMaxBet, call, fold, advancedBetDetails, seatId, timestamp }
  }

  return null
}

function getSpinnerInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result: any = { timestamp: 0 }

  if (source.timerResponse) {
    result.spinnerInfo = {
      timerName: getTimerName.call(this, response),
      timerTime: this.parseInt(source.timerResponse.timeCounter),
      turnSeatId: this.parseInt(source.timerResponse.tableIndex),
      flipUser: false
    }
  }

  result.timestamp = source.timestamp

  return result
}

function getBountyInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { seats: [], timestamp: 0 }

  const userInfo = source?.spectators?.details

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

function getPostBlindInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { gamePostBlind: false, showPostBlindCheckbox: false, fromInit: true, timestamp: source.timestamp }

  if (this.parseBool(source.autoPostBB) || this.parseInt(source.autoPostBB) === 0) {
    if (source.spectators && source.spectators.details) {

      const userDetails: any = Object.values(source.spectators.details)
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

function getWaitingListInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = {
    usersCount: null,
    userPosition: null,
    showCheckbox: false,
    joined: false,
    fromInit: true,
    timestamp: source.timestamp
  }
  if (source.waitingList) {
    result.usersCount = source.waitingListUserId.length
    result.userPosition = source.waitingListUserId.findIndex(userId => userId === this.parseInt(source.userId))
    result.showCheckbox = this.parseBool(source.waitingList)
    result.joined = result.userPosition >= 0
  }

  return result
}

function getSplitPotsInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = []

  // calculate ante amount in case of table-init and pass it in gamePots, since we do not get totalAnteAmount here
  if (Object.values(source.potBetOrder).length > 0)
    Object.values(source.potBetOrder).forEach(pot => result.push(this.parseInt(pot)))
  else if (source.ante > 0)
    result.push(Object.values(source.spectators?.details).length * this.parseInt(source.ante))

  return result
}

function getSplitPotsRitInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = []

  Object.values(source.potBetOrderRit || { }).forEach(pot => result.push(this.parseInt(pot)))

  return result
}

function getGameChipsInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = []

  if (source?.spectators?.details) {

    const userInfo: any = Object.values(source.spectators.details)

    for (const user of userInfo) {
      const amount = parseFloat(user.betAmount)
      const seatId = parseInt(user.tableIndex)
      const balance = parseFloat(user.tempBetBalance)
      if (amount) {
        result.push({ seatId, amount, balance })
      }
    }
  }

  return result
}

function getTourneyMessageInfo(this: TableConnector, response: any) {
  const source = response.classObj

  let showTableMessages = false
  let showTourneyBreak = false
  let showTourneyWinner = false
  let tourneyBreakTimer = null

  const gameTableMessagesDetails: TourneyMessageInterface = { id: 0 }
  const gameTourneyWinnerDetails: any = { }
  const fromInit = true
  const timestamp = source.timestamp

  if (this.parseInt(source.messageId) > 0 && this.isTourney && this.parseInt(source.messageId) !== 301) {

    const message = this.parseString(source.message)
    const messageId = this.parseInt(source.messageId)

    gameTableMessagesDetails.id = messageId
    gameTableMessagesDetails.headerLabel = 'Info'
    gameTableMessagesDetails.time = null

    if (messageId === TOURNEY_MESSAGES.IGNORE) {

      // Ignore response with messageId 301

    } else if (messageId === TOURNEY_MESSAGES.BREAK_TIME || messageId === TOURNEY_MESSAGES.BREAK_TIME_2) {

      showTableMessages = false
      showTourneyBreak = true
      gameTableMessagesDetails.hideMessage = false
      tourneyBreakTimer = (this.parseInt(source.remainingMinutes) + this.parseInt(source.remainingSeconds) / 60) || null
      gameTableMessagesDetails.isAddOn = this.parseInt(source.breakType) === 2

    } else if (messageId === TOURNEY_MESSAGES.WINNER) {
      const rank = this.parseInt(source.rank)
      let winnerPopupType: WinnerPopupType

      if ((source.price || source.totalUserBounty) && topRanks.includes(rank)) {
        winnerPopupType = WinnerPopupType.TOURNAMENT_WINNER
      } else {
        winnerPopupType = WinnerPopupType.TOURNAMENT_BUST_OUT
      }

      if (this.parseInt(source.prize) || source.prizeCoinTypeId === 8) {
        showTourneyWinner = true
        gameTourneyWinnerDetails.rank = rank
        gameTourneyWinnerDetails.prize = source.prize
        gameTourneyWinnerDetails.isBounty = false
        gameTourneyWinnerDetails.isChildTournament = source.prizeCoinTypeId === 8
        gameTourneyWinnerDetails.winnerPopupType = winnerPopupType
        gameTourneyWinnerDetails.bounty = source.totalUserBounty
        gameTourneyWinnerDetails.participants = source.totalTournamentParticipants

        if (gameTourneyWinnerDetails.isChildTournament) {
          gameTourneyWinnerDetails.ticketTournamentName = source.tournamentName
          gameTourneyWinnerDetails.ticketTournamentStartTime = source.tournamentTimestamp
          gameTourneyWinnerDetails.serverUrl = source.serverUrl
          gameTourneyWinnerDetails.serverId = source.serverId
          gameTourneyWinnerDetails.tournamentId = source.parentTournamentId
        }
      } else {
        gameTableMessagesDetails.headerLabel = ''
        gameTableMessagesDetails.hideMessage = false
        gameTableMessagesDetails.message = `Your rank: ${source.rank}`
        showTableMessages = true
      }

    } else {

      if (messageId === TOURNEY_MESSAGES.TABLE_CLOSED) {

        gameTableMessagesDetails.hideMessage = false
        gameTableMessagesDetails.message = 'Table closed'

      } else if (messageId === TOURNEY_MESSAGES.FINISHED) {

        gameTableMessagesDetails.hideMessage = false
        gameTableMessagesDetails.message = 'Tournament finished'

      } else if (messageId === TOURNEY_MESSAGES.BREAK_STARTING) {
        gameTableMessagesDetails.hideMessage = true // Hide this message when break starts, so not passing time here
        gameTableMessagesDetails.message = 'Break will start when hands on all tables are finished'

      } else if (messageId === TOURNEY_MESSAGES.HAND_STARTING) {
        gameTableMessagesDetails.headerLabel = ''
        gameTableMessagesDetails.hideMessage = true
        gameTableMessagesDetails.message = message
        gameTableMessagesDetails.time = Number(message.match(/\d+/)[0] || 0) * 1000

      } else if (messageId === TOURNEY_MESSAGES.CANCELLED) {

        gameTableMessagesDetails.headerLabel = translate(`tableTourneyMessages.tournamentCancelled`)
        gameTableMessagesDetails.hideMessage = false
        gameTableMessagesDetails.message = translate(`tableTourneyMessages.tournamentCancelledDesc`)

      } else if (messageId === TOURNEY_MESSAGES.RESCHEDULED) {
        gameTableMessagesDetails.headerLabel = translate(`tableTourneyMessages.tournamentReschedule`)
        gameTableMessagesDetails.hideMessage = false
        gameTableMessagesDetails.message = translate(`tableTourneyMessages.tournamentRescheduleDesc`)

      } else if (messageId === TOURNEY_MESSAGES.TIMES_UP) {
        gameTableMessagesDetails.headerLabel = translate(`tableTourneyMessages.tournamentTimesUp`)
        gameTableMessagesDetails.hideMessage = false
        gameTableMessagesDetails.message = translate(`tableTourneyMessages.tournamentTimesUpDesc`)

      } else if (messageId === TOURNEY_MESSAGES.IN_THE_MONEY) {

        gameTableMessagesDetails.hideMessage = true
        gameTableMessagesDetails.message = 'In the money'
        gameTableMessagesDetails.time = AUTO_HIDE_MESSAGE_TIME

        const emojiState = { emojiId: 9, showOnAllPlayers: true, timestamp: source.timestamp }

        this.fireAnimationEvent('table-emoji-show', emojiState)

      } else if (messageId === TOURNEY_MESSAGES.MULTI_DAY_LAST_LEVEL) {
        gameTableMessagesDetails.hideMessage = false
        gameTableMessagesDetails.message = translate(`tableTourneyMessages.multiDayLastLevel`)
      }

      showTableMessages = true

    }

  }

  return {
    showTableMessages,
    showTourneyBreak,
    showTourneyWinner,
    tourneyBreakTimer,
    gameTableMessagesDetails,
    gameTourneyWinnerDetails,
    fromInit,
    timestamp
  }

}

function getGameStateInfo(this: TableConnector, response: any) {
  const source = response.classObj

  const gameId = this.parseInt(source.gameId)
  const bounty = this.parseInt(source.bounty)
  const isProgressiveBounty = this.parseBool(bounty === 2)

  let gameNumberOfCards = NUMBER_OF_CARDS.HOLD_EM
  if (gameId === GAME_ID.PLO_4) gameNumberOfCards = NUMBER_OF_CARDS.PLO_4
  if (gameId === GAME_ID.PLO_5) gameNumberOfCards = NUMBER_OF_CARDS.PLO_5
  if (gameId === GAME_ID.PLO_6) gameNumberOfCards = NUMBER_OF_CARDS.PLO_6
  if (gameId === GAME_ID.SUPER_HOLD_EM) gameNumberOfCards = NUMBER_OF_CARDS.SUPER_HOLD_EM

  const isPrivateTable = this.parseBool(source.privateTable)
  const isPracticeGame = this.parseInt(source.coinType) === COIN_TYPE.PRACTICE
  const isCashGame = this.parseInt(source.coinType) === COIN_TYPE.CASH

  return {
    availableExtraTime: this.parseInt(source.availableExtraTime),
    userSeated: this.parseInt(source.tableIndex) >= 0,
    userInGame: this.parseBool(source.playing),
    userSeatId: this.parseInt(source.tableIndex),
    gameBigBlind: this.parseFloat(source.bigBlind),
    gameSmallBlind: this.parseFloat(source.smallBlind),
    gameTotalPotAmount: this.parseFloat(source.potAmount),
    gameNumberOfSeats: this.parseInt(source.maxPlayers),
    gameAnonymous: this.parseBool(source.anonymousTable),
    gameOptionRitChecked: this.parseBool(source.ritCheckBox),
    gameOptionStraddleChecked: this.parseBool(source.straddle),
    gameRitAllowed: this.parseBool(source.runItTwiceTable),
    gameStraddleAllowed: this.parseBool(source.isStraddle),
    gameAntiBankingTime: this.parseInt(source.antiBankingTime),
    isAutoSitout: this.parseBool(source.autoBurstSitOut),
    gameOptionAutoReBuyChecked: this.parseBool(source.autoRebuyChecked),
    gameOptionAutoDoubleReBuyChecked: this.parseBool(source.autoDoubleRebuyChecked),
    gameOptionAutoAddOnChecked: this.parseBool(source.autoAddonChecked),
    gameAddOn: this.parseBool(source.addonButtonShow),
    gameAutoReBuyAllowed: this.parseBool(source.rebuyIn),
    gameAutoDoubleReBuyAllowed: this.parseBool(source.doubleRebuyIn),
    gameAutoAddOnAllowed: this.parseBool(source.addon),
    gameReBuyAllowed: this.parseBool(source.rebuyIn),
    showHandStrength: this.parseBool(source.handStrength) && this.parseBool(source.dealerBestCards) && this.parseBool(source.userBestCards),
    sitOutNextHand: this.parseBool(source.sitOutCheckBox?.sitOutNextHand),
    isTourney: this.isTourney,
    anteAmount: this.parseInt(source.ante),
    gameName: this.parseString(source.tournamentName),
    gameHandId: this.parseInt(source.playGroupId),
    gameMinBuyIn: this.parseInt(source.maxBuyIn),
    gameMaxBuyIn: this.parseInt(source.minBuyIn),
    isInit: true,
    isProgressiveBounty,
    gameNumberOfCards,
    gameId,
    isPrivateTable,
    isPracticeGame,
    isCashGame,
    gameType: source.gameType,
  }
}

function getUserStateInfo(this: TableConnector, response: any) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const source = response.classObj
  const result = { isFolded: false, isSitOut: false }

  if (source.spectators && source.spectators.details) {
    const userInfo: any[] = Object.values(source.spectators.details)
    const user = userInfo.find(user => this.parseInt(user.userId) === this.parseInt(session.USER_ID))

    if (user) {
      if (user.isSitOut) { result.isSitOut = true }
      if (user.userFold) { result.isFolded = true }
    }
  }

  return result
}

function getHandStrengthInfo(this: TableConnector, response: any) {
  const source = response.classObj

  const result: any = { }

  if (this.parseBool(source.handStrength)) {
    result.handStrength = this.parseString(source.handStrength)
  }

  result.timestamp = source.timestamp

  return result
}

function getFinalTableDetails(this: TableConnector, response: any) {
  const source = response.classObj
  const result: any = { isFinalTable: false }
  result.isFinalTable = this.parseBool(source.finalTable)

  result.timestamp = source.timestamp

  return result
}

function getReservedSeats(this: TableConnector, response: any) {
  const source = response.classObj

  return source.spectators.reservedUserIndexList.map(seatId => ({
    seatId: this.parseInt(seatId),
    status: 'reserved',
    timestamp: source.timestamp
  }))
}

function getShowCardsInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { userCards: [], timestamp: 0 }

  if (source.flipPlayerCards) {
    const userInfo: any = Object.values(source.flipPlayerCards)

    for (const user of userInfo) {
      const cards = getFormattedCards.call(this, this.parseString(user.playersCards))
      const seatId = this.parseInt(user.tableIndex)
      result.userCards.push({ cards, seatId })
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

function getSitAndGoDetails(this: TableConnector, response: any) {
  const source = response.classObj
  return {
    timestamp: null,
    isSng: this.parseBool(source.sitAndGo)
  }
}

function getFreeRollTourneyDetails(this: TableConnector, response: any) {
  const source = response.classObj
  return {
    timestamp: null,
    isFreeRollTourney: this.parseBool(source.freeRollTournament)
  }
}

function getTimerTournamentDetails(this: TableConnector, response: any) {
  const source = response.classObj

  return {
    timerTournament: this.parseBool(source.timerTournament),
    timerTournamentRemainingMinutes: this.parseInt(source.timerTournamentRemaingMinutes),
    timerTournamentRemainingLevel: this.parseInt(source.timerTournamentRemaingLevel)
  }
}

function getTourneyThemeInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { tableThemeId: 0, timestamp: 0, finalTableThemeId: 0 }
  result.tableThemeId = this.parseInt(source.customThemeId)
  result.finalTableThemeId = this.parseInt(source.finalThemeId)

  return result
}

function getExtraTimer(this: TableConnector, response: any) {
  const source = response.classObj
  const result = {
    seatId: null,
    status: null,
    timestamp: null,
  }

  if (source.timerResponse && (source.timerResponse.extraTime || source.timerResponse.disconnectExtraTime)) {
    const status = source.timerResponse.extraTime ? 'extraTime' : 'disconnectedTime'
    result.seatId = this.parseInt(source.timerResponse.tableIndex)
    result.status = status
    result.timestamp = source.timestamp
  }

  return result

}

function processInitDetails(this: TableConnector, response: any, isShiftingTable: boolean) {
  const gameState: any = { }
  const dealerState: any = { }
  const showUserCards: any = { }
  const hideUserCards: any = { }
  const hideMessageState: any = { }
  const hideActions: any = { }
  const extraTime: any = { }
  const bountyHide: any = { }
  const userSeatedState: any = { }
  const timerDetails: any = {}

  const gameSpinner = getSpinnerInfo.call(this, response)
  const gamePots = getSplitPotsInfo.call(this, response)
  const gamePotsRit = getSplitPotsRitInfo.call(this, response)
  const userSeats = getUserSeatInfo.call(this, response)
  const userNotes = getUserNotesInfo.call(this, response)
  const allUserNotes = getUserNotes.call(this, response)
  const openCards = getOpenCardsInfo.call(this, response)
  const gameChips = getGameChipsInfo.call(this, response)
  const flopState = getFlopStateInfo.call(this, response)
  const dealSeatId = getDealerSeatIdInfo.call(this, response)
  const waitingListDetails = getWaitingListInfo.call(this, response)
  const handStrength = getHandStrengthInfo.call(this, response)
  const userAdvanceTurnOptions = getAdvanceTurnInfo.call(this, response)
  const tourneyMessage = getTourneyMessageInfo.call(this, response)
  const postBlinds = getPostBlindInfo.call(this, response)
  const bountyDetails = getBountyInfo.call(this, response)
  const finalTableDetails = getFinalTableDetails.call(this, response)
  const reservedSeats = getReservedSeats.call(this, response)
  const showCards = getShowCardsInfo.call(this, response)
  const dealMakingInfo = getDealMakingInfo.call(this, response)
  const tableThemeInfo = getTourneyThemeInfo.call(this, response)
  const extraTimeSeat = getExtraTimer.call(this, response)
  const sngDetail = getSitAndGoDetails.call(this, response)
  const freeRollTourneyDetail = getFreeRollTourneyDetails.call(this, response)
  const { isFolded, isSitOut } = getUserStateInfo.call(this, response)

  const {
    availableExtraTime,
    userSeated,
    userInGame,
    userSeatId,
    gameBigBlind,
    gameSmallBlind,
    gameTotalPotAmount,
    gameNumberOfSeats,
    gameNumberOfCards,
    gameAnonymous,
    gameOptionRitChecked,
    gameAntiBankingTime,
    gameOptionStraddleChecked,
    gameRitAllowed,
    gameStraddleAllowed,
    isAutoSitout,
    gameOptionAutoReBuyChecked,
    gameOptionAutoDoubleReBuyChecked,
    gameOptionAutoAddOnChecked,
    gameAddOn,
    gameAutoReBuyAllowed,
    gameAutoDoubleReBuyAllowed,
    gameAutoAddOnAllowed,
    gameReBuyAllowed,
    gameLevel,
    showHandStrength,
    sitOutNextHand,
    gameId,
    isTourney,
    isProgressiveBounty,
    isInit,
    isPrivateTable,
    isPracticeGame,
    isCashGame,
    gameName,
    anteAmount,
    gameHandId,
    gameMinBuyIn,
    gameMaxBuyIn,
    gameType,
  } = getGameStateInfo.call(this, response)

  const { timerTournament, timerTournamentRemainingMinutes, timerTournamentRemainingLevel } = getTimerTournamentDetails.call(this, response)

  const currentUser = userSeats.seats.find(user => user.seatId === userSeatId)
  const userCards = currentUser?.cards
  const userTurnOptions = getTurnInfo.call(this, response, currentUser)

  const turnSeatId = gameSpinner.spinnerInfo?.turnSeatId || null
  const reJoinState = {
    isAutoSitout,
    fromInit: true,
    timestamp: response.classObj.timestamp
  }

  const handId = { timestamp: null, message: '' }

  extraTime.availableExtraTime = availableExtraTime
  extraTime.timestamp = null

  gameState.userSeatId = userSeatId
  gameState.dealSeatId = dealSeatId
  gameState.turnSeatId = turnSeatId
  gameState.openCards = openCards
  gameState.gameNumberOfSeats = gameNumberOfSeats
  gameState.gameNumberOfCards = gameNumberOfCards
  gameState.userSeats = userSeats.seats
  gameState.userSeated = userSeated
  gameState.userInGame = userInGame
  gameState.userNotes = userNotes
  gameState.isFolded = isFolded
  gameState.isSitOut = isSitOut
  gameState.flopState = flopState
  gameState.gameChips = gameChips
  gameState.gameAnonymous = gameAnonymous
  gameState.gameOptionRitChecked = gameOptionRitChecked
  gameState.gameOptionStraddleChecked = gameOptionStraddleChecked
  gameState.gameRitAllowed = gameRitAllowed
  gameState.gameStraddleAllowed = gameStraddleAllowed
  gameState.gameOptionAutoReBuyChecked = gameOptionAutoReBuyChecked
  gameState.gameOptionAutoDoubleReBuyChecked = gameOptionAutoDoubleReBuyChecked
  gameState.gameOptionAutoAddOnChecked = gameOptionAutoAddOnChecked
  gameState.gameTotalPotAmount = gameTotalPotAmount
  gameState.gamePots = gamePots
  gameState.gamePotsRit = gamePotsRit
  gameState.sitOutNextHand = sitOutNextHand
  gameState.isAutoSitout = isAutoSitout
  gameState.gameId = gameId
  gameState.isTourney = isTourney
  gameState.isPrivateTable = isPrivateTable
  gameState.isPracticeGame = isPracticeGame
  gameState.isCashGame = isCashGame
  gameState.gameName = gameName
  gameState.anteAmount = anteAmount
  gameState.isProgressiveBounty = isProgressiveBounty
  gameState.gameHandId = gameHandId
  gameState.tableThemeId = tableThemeInfo.tableThemeId
  gameState.finalTableThemeId = tableThemeInfo.finalTableThemeId
  gameState.isDealMaking = dealMakingInfo.isDealMaking
  gameState.isSng = sngDetail.isSng
  gameState.isFreeRollTourney = freeRollTourneyDetail.isFreeRollTourney
  gameState.gameType = gameType

  gameState.gameAutoDoubleReBuyAllowed = gameAutoDoubleReBuyAllowed
  gameState.gameAutoAddOnAllowed = gameAutoAddOnAllowed
  gameState.gameReBuyAllowed = gameReBuyAllowed
  gameState.handStrength = handStrength
  gameState.isInit = isInit

  gameState.gameLevel = gameLevel
  gameState.gameAutoReBuyAllowed = gameAutoReBuyAllowed
  gameState.gameBigBlind = gameBigBlind
  gameState.gameSmallBlind = gameSmallBlind
  gameState.gameMinBuyIn = gameMinBuyIn
  gameState.gameMaxBuyIn = gameMaxBuyIn
  gameState.gameAntiBankingTime = gameAntiBankingTime
  gameState.tableShifting = isShiftingTable
  gameState.isChatBlocked = this.parseBool(response.classObj.chatBlocked)
  gameState.timestamp = response.classObj.timestamp
  gameState.isHandFinished = false

  dealerState.dealSeatId = dealSeatId
  dealerState.timestamp = response.classObj.timestamp

  showUserCards.userCards = userCards
  showUserCards.timestamp = response.classObj.timestamp

  hideMessageState.fromInit = true
  hideMessageState.timestamp = response.classObj.timestamp
  hideActions.timestamp = response.classObj.timestamp
  hideUserCards.timestamp = response.classObj.timestamp

  userSeatedState.userSeated = userSeated
  userSeatedState.timestamp = response.classObj.timestamp

  bountyHide.timestamp = response.classObj.timestamp

  timerDetails.timerTournament = timerTournament
  timerDetails.timerTournamentRemainingMinutes = timerTournamentRemainingMinutes
  timerDetails.timerTournamentRemainingLevel = timerTournamentRemainingLevel
  timerDetails.timestamp = response.classObj.timestamp

  handId.message = userSeats.gameHandId ? `New Hand: ${userSeats.gameHandId}` : ''

  this.gameState.setState(gameState)
  this.gameState.updateGameState('table-update-user-notes', { _playerUserNotes: allUserNotes })
  this.gameState.updateGameState('table-bet-chips', { betChipsInfo: gameChips })

  // Animation events
  this.fireAnimationEvent('table-init', gameState)
  this.fireAnimationEvent('table-user-seated', userSeatedState)

  if (userSeats.seats?.length) {
    this.fireAnimationEvent('table-get-latest-vpip', { seats: userSeats.seats })
  }

  if (showCards.userCards?.length) {
    this.fireAnimationEvent('table-deal-cards-open-cards', showCards)
  }

  // Show spinner
  if (gameSpinner.spinnerInfo) {
    this.fireAnimationEvent('table-spinner-timing-show', gameSpinner)
  }

  // Show extra timer icon
  if (userInGame) {
    this.fireAnimationEvent('table-player-extra-timer-show', extraTime)
  } else {
    this.fireAnimationEvent('table-player-extra-timer-hide', extraTime)
  }

  // Show reserved seats status
  if (!this.isTourney) {
    reservedSeats.forEach(seats => {
      this.fireAnimationEvent('table-player-status', seats)
    })
  }

  // Show extra/disconnected time status
  if (extraTimeSeat.status) {
    this.fireAnimationEvent('table-player-status', extraTimeSeat)
  }

  // Show/Hide deal
  if (this.isTourney) {
    if (dealMakingInfo.isDealMaking) {
      this.fireAnimationEvent('table-deal-making-action-show', dealMakingInfo)
    } else {
      this.fireAnimationEvent('table-deal-making-action-hide', dealMakingInfo)
    }
  }

  // Show/hide bounty in tourneys
  if (this.isTourney) {
    this.fireAnimationEvent('table-bounty-show', bountyDetails)
    this.fireAnimationEvent('table-details-set-data', timerDetails)
  }

  // Show/Hide user action
  if (userInGame && !isFolded && !isSitOut && userTurnOptions) {
    this.fireAnimationEvent('table-player-action-show', userTurnOptions)
  } else {
    this.fireAnimationEvent('table-player-action-hide', hideActions)
  }

  // Show/Hide advance action
  if (userInGame && !isFolded && !isSitOut && userAdvanceTurnOptions) {
    this.fireAnimationEvent('table-player-advance-action-show', userAdvanceTurnOptions)
  } else {
    this.fireAnimationEvent('table-player-advance-action-hide', hideActions)
  }

  // Show hand strength
  if (showHandStrength) {
    this.fireAnimationEvent('table-player-hand-strength-meter-show', handStrength)
  }

  if (userSeated) {
    this.fireAnimationEvent('table-player-hand-strength-meter-show', handStrength)
  } else {
    this.fireAnimationEvent('table-player-hand-strength-meter-hide', handStrength)
  }

  // Show/Hide tourney message
  if (tourneyMessage.showTableMessages) {
    this.fireAnimationEvent('table-tourney-message-show', tourneyMessage)
  } else {
    this.fireAnimationEvent('table-tourney-message-hide', tourneyMessage)
  }

  // Show/Hide tourney timer
  if (tourneyMessage.showTourneyBreak) {
    this.fireAnimationEvent('table-tourney-break-show', tourneyMessage)
  } else {
    this.fireAnimationEvent('table-tourney-break-hide', hideMessageState)
  }

  // Set tourney timer
  if (tourneyMessage.showTourneyBreak && tourneyMessage.tourneyBreakTimer) {
    this.fireAnimationEvent('table-tourney-break-timer-set', tourneyMessage)
  }

  // Show/Hide tourney winner
  if (tourneyMessage.showTourneyWinner) {
    this.fireAnimationEvent('table-tournament-winner-popup-show', { ...tourneyMessage, winnerPopupType: WinnerPopupType.TOURNAMENT_WINNER })
  }

  // Show/Hide addOn button
  if (gameAddOn) {
    this.fireAnimationEvent('table-add-on-action-show', hideMessageState)
  } else {
    this.fireAnimationEvent('table-add-on-action-hide', hideMessageState)
  }

  // Show/Hide rejoin
  const showReJoin = isSitOut && userSeated

  if (showReJoin) {
    this.fireAnimationEvent('table-rejoin-show', reJoinState)
  } else {
    this.fireAnimationEvent('table-rejoin-hide', hideMessageState)
  }

  // Show/Hide post blinds
  if (userSeated && !userInGame && userSeats.seats.length > 2 && postBlinds.showPostBlindCheckbox && !this.isTourney) {
    this.fireAnimationEvent('table-post-blinds-show', postBlinds)
  } else {
    this.fireAnimationEvent('table-post-blinds-hide', hideMessageState)
  }

  // Show/Hide waiting list
  if (!userSeated && waitingListDetails.showCheckbox && !this.isTourney) {
    this.fireAnimationEvent('table-waiting-list-show', waitingListDetails)
  } else {
    this.fireAnimationEvent('table-waiting-list-hide', hideMessageState)
  }

  // Show hide user tab cards
  if (gameState.userInGame && gameState.userSeated && userCards?.length) {
    this.fireAnimationEvent('table-player-tab-cards-show', showUserCards)
  } else {
    this.fireAnimationEvent('table-player-tab-cards-hide', hideUserCards)
  }

  // Show hide user tab indicator
  if (userInGame && (turnSeatId === gameState.userSeatId)) {
    this.fireAnimationEvent('table-player-tab-timer-show', hideUserCards)
  } else {
    this.fireAnimationEvent('table-player-tab-timer-hide', hideUserCards)
  }

  if (this.isTourney) {
    if (finalTableDetails.isFinalTable) {
      this.gameState.updateGameState('table-final-table', finalTableDetails)
      this.fireAnimationEvent('table-final-table', finalTableDetails)
    } else if (tableThemeInfo.tableThemeId) {
      this.fireAnimationEvent('table-update-theme', tableThemeInfo)
    }
  }

  this.fireAnimationEvent('table-zoom-update-hand-id', handId)

  if (isShiftingTable) { // Show shifting message on shifting table in tourneys
    const gameTableMessagesDetails: TourneyMessageInterface = {
      id: 303, // Just to show up the message same as Blinds up
      hideMessage: true,
      time: AUTO_HIDE_MESSAGE_TIME,
      headerLabel: 'Info',
      message: 'You have been shifted to a new table. Good Luck!'
    }
    const tableShiftingMessage = {
      gameTableMessagesDetails,
      fromInit: true,
      timestamp: null
    }
    this.fireAnimationEvent('table-tourney-message-show', tableShiftingMessage)
  }

}

async function init(this: TableConnector, isShiftingTable?: boolean) {

  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  try {
    const response: any = await this.emitAsync(
      'InitRequest', {
        roomId: this.roomId,
        gameType: this.gameType,
        sessionId: session.SESSION_ID,
        messageId: -1,
      },
    )

    processInitDetails.call(this, response, isShiftingTable)
  } catch (err) {
    // Handle Error
  }

}

export default {
  requestMethod: init
}
