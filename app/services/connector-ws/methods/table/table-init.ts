import { TableConnector } from '../../connector'
import { union } from 'lodash'

function getCardRank(this: TableConnector, rank: string) {
  if (rank === '11') return 'J'
  else if (rank === '12') return 'Q'
  else if (rank === '13') return 'K'
  else return 'A'
}

function getCardSuit(this: TableConnector, suit: string) {
  if (suit === 'heart') return 'H'
  else if (suit === 'spade') return 'S'
  else if (suit === 'club') return 'C'
  else return 'D'
}

function getUserCaption(this: TableConnector, user: any) {
  if (this.parseInt(user.status) === 1 || this.parseInt(user.status) === -1) {
    return 'WaitForBB'
  } else if (this.parseInt(user.status) === 2) {
    return 'disconnected'
  } else if (this.parseBool(user.isSitOut)) {
    return 'sitOut'
  } else if (this.parseBool(user.userFold)) {
    return 'fold'
  } else if (this.parseString(user.userAction)) {
    return this.parseString(user.userAction).toLowerCase()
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

function getWinType(this: TableConnector, winnerInfo: any) {
  const winType = this.parseString(winnerInfo.winTypeRit) || this.parseString(winnerInfo.winType)
  const result = winType.split('|')[0].split("_").join(" ").toUpperCase()

  return result
}

function getConcatenatedRitValues(this: TableConnector, value: string, ritValue: string, index: number) {
  const result = value ? value.split('|') : []
  const resultRit = ritValue ? ritValue.split('|') : []
  return [...result, ...resultRit][index]
}

function getUserInfo(this: TableConnector, playerId: number, winnerInfo: any) {
  if (winnerInfo.otherDetails || winnerInfo.otherDetailsRit) {
    const userInfo: any = union(Object.values(winnerInfo.otherDetails) || [], Object.values(winnerInfo.otherDetailsRit) || [])

    for (const user of userInfo) {
      if (playerId === this.parseInt(user.userId)) {
        return {
          seatId: this.parseInt(user.tableIndex),
          balance: this.parseFloat(userInfo.tempBetBalance),
          userCards: getFormattedCards.call(this, this.parseString(user.playersCards))
        }
      }
    }

    return { }
  }

  return { }
}

function getWinningUserIds(this: TableConnector, userId: string, userIdRit: string) {
  const result = userId ? userId.split('|') : []
  const resultRit = userIdRit ? userIdRit.split('|') : []

  return [...result, ...resultRit]
}

function getUserSeatInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result: any = []

  if (source.spectators && source.spectators.details) {
    const userInfo: any = Object.values(source.spectators.details)

    for (const user of userInfo) {
      const seatId = this.parseInt(user.tableIndex)

      if (seatId === -1) continue

      const state = getUserCaption.call(this, user)

      const userCards = this.parseString(user.playersCards)
      const cards = getFormattedCards.call(this, userCards)

      result.push({
        seatId,
        userId: this.parseInt(user.userId),
        avatarId: this.parseInt(user.avatarNumber),
        username: this.parseString(user.userName),
        stake: this.parseFloat(user.tempBetBalance),
        level: this.parseString(user.tierLevelName),
        state,
        cards
      })
    }
  }

  return result
}

function getUserNotesInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = []

  if (source.players) {
    const userInfo: any = Object.values(source.players)
    for (const user of userInfo) {
      result.push({
        username: this.parseString(user.name),
        color: this.parseString(user.color),
        message: this.parseString(user.message)
      })
    }
  }

  return result
}

function getOpenCardsInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const cards = []

  if (source.timerResponse) {
    const ritCards = getFormattedCards.call(this, this.parseString(source.timerResponse.dealerCardsRit))
    const nonRitCards = getFormattedCards.call(this, this.parseString(source.timerResponse.dealerCards))
    cards.push(...ritCards, ...nonRitCards)
  }

  return cards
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

function getTurnInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result: any = { }

  if (source.timerResponse && source.timerResponse.playing && source.timerResponse.showList) {
    const actionsValues = source.timerResponse.showList

    result.callAmount = this.parseFloat(source.timerResponse.callAmount)
    result.fold = this.parseBool(actionsValues.fold)
    result.check = this.parseBool(actionsValues.check)

    if (this.parseBool(actionsValues.raised)) {
      result.raised = { min: this.parseInt(actionsValues.scrollMinVal), max: this.parseInt(actionsValues.scrollMaxVal) }
    } else {
      result.raised = null
    }
  }

  return result
}

function getTimerName(this: TableConnector, response: any) {
  const source = response.classObj

  if (source.timerResponse.extraTime) {
    return 'ExtraTime'
  } else if (source.timerResponse.disconnectExtraTime) {
    return 'DisconnectedTime'
  } else {
    return 'TurnTime'
  }
}

function getAdvanceTurnInfo(this: TableConnector, response: any) {
  const source = response.classObj

  if (source.timerResponse && source.timerResponse.playing && source.timerResponse.showList) {
    const data = source.timerResponse
    const seatId = this.parseInt(data.tableIndex)
    const call = this.parseBool(data.showList.call)
    const fold = this.parseBool(data.showList.fold)
    const roundMaxBet = this.parseFloat(data.roundMaxBet)
    const advancedBetDetails = this.parseFloat(data.showList.advancedBetDetails[this.parseString(response.loggedInUserId)])

    return { roundMaxBet, call, fold, advancedBetDetails, seatId }
  }

  return { }
}

function getSpinnerInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result: any = { spinnerInfo: { }, timestamp: 0 }

  if (source.timerResponse) {
    result.spinnerInfo.timerName = getTimerName.call(this, response)
    result.spinnerInfo.timerTime = this.parseInt(source.timerResponse.timeCounter)
    result.spinnerInfo.turnSeatId = this.parseInt(source.timerResponse.tableIndex)
  }

  result.timestamp = source.timestamp

  return result
}

function getPostBlindInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { gamePostBlind: false, showPostBlindCheckbox: false }

  if (this.parseBool(source.autoPostBB) || this.parseInt(source.autoPostBB) === 0) {
    if (source.spectators && source.spectators.details) {

      const userDetails: any = Object.values(source.spectators.details)
      const userId = this.parseInt(response.userId)
      const autoPostBB = this.parseInt(response.autoPostBB)
      const numberOfPlayersPlaying = this.parseInt(userDetails.length)

      const user = userDetails.find(user => this.parseInt(user.userId) === userId)
      if (user) {
        const status = this.parseInt(user.status)
        if (autoPostBB === 1 && (status === 1 || (!this.parseBool(user.tableCards) && numberOfPlayersPlaying > 2))) {
          result.gamePostBlind = true
          result.showPostBlindCheckbox = true
        } else if (status === 1 && (!autoPostBB || autoPostBB === 2)) {
          result.gamePostBlind = true
        }
      }
    }
  }

  return result
}

function getWaitingListInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result: any = {
    usersCount: null,
    userPosition: null,
    showCheckbox: false,
    joined: false,
  }
  if (source.waitingList) {
    result.usersCount = source.waitingListUserId.length
    result.userPosition = source.waitingListUserId.findIndex(userId => userId === this.parseInt(source.userId))
    result.showCheckbox = this.parseBool(source.waitingList)
    result.joined = result.userPosition >= 0
  }

  return result
}

function getSitOutInfo(this: TableConnector, response: any) {
  const source = response.classObj

  if (source.sitOutCheckBox) {
    return {
      sitOutAll: this.parseBool(source.sitOutCheckBox.sitOutAll),
      sitOutTourney: this.parseBool(source.sitOutCheckBox.sitOutTourney),
      sitOutNextHand: this.parseBool(source.sitOutCheckBox.sitOutNextHand),
      sitOutNextBB: this.parseBool(source.sitOutCheckBox.sitOutNextBB),
      sitOutCash: this.parseBool(source.sitOutCheckBox.sitOutCash)
    }
  }

  return { }
}

// function getUserCardsInfo(this: TableConnector, winnerInfo: any[], response: any) {
//   const source = response.classObj
//   const result = []
//
//   if (source.spectators && source.spectators.details) {
//     const userInfo: any = Object.values(source.spectators.details)
//     for (const user of userInfo) {
//       if (!this.parseBool(user.userFold) && !this.parseBool(user.isSitOut) && this.parseBool(user.playersCards) && this.parseInt(user.tableIndex) >= 0) {
//         result[parseInt(user.tableIndex)] = getFormattedCards.call(this, this.parseString(user.playersCards))
//       }
//     }
//   }
//
//   return result
// }

function getAutoMuckCardsInfo(this: TableConnector, response: any) {
  const source = response.classObj.winnerResponse
  const result = []

  const winningUserIds = getWinningUserIds.call(this, this.parseString(source.userId), this.parseString(source.userIdRit))
  const userInfo: any = union(Object.values(source.otherDetails) || [], Object.values(source.otherDetailsRit) || [])

  for (const user of userInfo) {
    if (this.parseInt(user.autoMuck) === 0 && winningUserIds.indexOf(this.parseString(user.userId)) === -1) {
      result.push({
        seatId: this.parseInt(user.tableIndex),
        cards: getFormattedCards.call(this, this.parseString(user.playersCards))
      })
    }
  }

  return result
}

function getSeatIdInfo(this: TableConnector, playerId: number, response: any) {
  const source = response.classObj.winnerResponse

  if (source.otherDetails || source.otherDetailsRit) {
    const userInfo: any = union(Object.values(source.otherDetails) || [], Object.values(source.otherDetailsRit) || [])

    for (const user of userInfo) {
      if (playerId === this.parseInt(user.userId)) {
        return { seatId: this.parseInt(user.tableIndex) }
      }
    }

    return -1
  }

  return -1
}

function getUserShowCardsInfo(this: TableConnector, response: any) {
  const source = response.classObj.winnerResponse
  const result = []

  if (source.showCardDetails) {
    return Object.entries(source.showCardDetails).map(user => ({
      seatId: getSeatIdInfo.call(this, this.parseInt(user[0]), response),
      cards: getFormattedCards.call(this, this.parseString(user[1]))
    }))
  }

  return result
}

function getUserCardsInfo(this: TableConnector, winnerInfo: any[], response: any) {
  const result = []

  const autoMuckCards = getAutoMuckCardsInfo.call(this, response)
  const showCards = getUserShowCardsInfo.call(this, response)

  winnerInfo.forEach(winner => {
    result.push({
      seatId: this.parseInt(winner.seatId),
      cards: winner.userCards
    })
  })

  result.push(...autoMuckCards)
  result.push(...showCards)

  return result
}

function getFlopStateInfo(this: TableConnector, response: any) {
  const openCards = getOpenCardsInfo.call(this, response)
  return openCards.length > 0 ? 'postFlop' : 'preFlop'
}

function getSplitPotsInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = []

  Object.values(source.potBetOrder || { }).forEach(pot => result.push(this.parseInt(pot)))
  Object.values(source.potBetOrderRit || { }).forEach(pot => result.push(this.parseInt(pot)))

  return result
}

function getGameChipsInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = []

  if (source.spectators && source.spectators.details) {

    const userInfo: any = Object.values(source.spectators.details)

    for (const user of userInfo) {
      const amount = parseInt(user.betAmount)
      const seatId = parseInt(user.tableIndex)
      if (amount) {
        result.push({ seatId, amount })
      }
    }
  }

  return result
}

function getWinnerInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { winnerInfo: [], userCards: [], timestamp: 0 }

  if (source.winnerResponse) {
    const winnerInfo = source.winnerResponse
    const winningUserIds = getWinningUserIds.call(this, this.parseString(winnerInfo.userId), this.parseString(winnerInfo.userIdRit))

    result.winnerInfo.push(...winningUserIds.map((userId, index) => {
      const { seatId, balance, userCards } = getUserInfo.call(this, this.parseInt(userId), winnerInfo)
      const winnerHand = getWinType.call(this, winnerInfo)
      const winnerProfit = getConcatenatedRitValues.call(this, this.parseString(winnerInfo.gameProfit), this.parseString(winnerInfo.gameProfitRit), index)
      const winnerAmount = getConcatenatedRitValues.call(this, this.parseString(winnerInfo.winAmountNoRake), this.parseString(winnerInfo.winAmountNoRakeRit), index)

      const bestHandCards = getFormattedCards.call(this, this.parseString(winnerInfo.dealerWinCards))
      const winCards = getFormattedCards.call(this, this.parseString(winnerInfo.dealerCards))

      return { seatId, winnerProfit, winnerAmount, balance, userCards, bestHandCards, winCards, winnerHand }
    }))

    const userCards = getUserCardsInfo.call(this, result.winnerInfo, response)
    result.userCards = userCards
  }

  result.timestamp = source.timestamp

  return result
}

function getGameStateInfo(this: TableConnector, response: any) {
  const source = response.classObj

  const gameId = this.parseInt(source.gameId)
  let gameNumberOfCards = 2
  if (gameId === 2) gameNumberOfCards = 4
  if (gameId === 17) gameNumberOfCards = 5

  return {
    userSeated: this.parseInt(source.tableIndex) >= 0,
    userInGame: this.parseBool(source.playing),
    userSeatId: this.parseInt(source.tableIndex),
    gameBigBlind: this.parseInt(source.bigBlind),
    gameSmallBlind: this.parseInt(source.smallBlind),
    gameTotalPotAmount: this.parseFloat(source.potAmount),
    gameNumberOfSeats: this.parseInt(source.maxPlayers),
    gameNumberOfCards: gameNumberOfCards,
    gameAnonymous: this.parseBool(source.anonymousTable),
    gameOptionRit: this.parseBool(source.ritCheckBox),
    gameOptionStraddle: this.parseBool(source.straddle),
    showRitCheckbox: this.parseBool(source.runItTwiceTable),
    showStraddleCheckbox: this.parseBool(source.isStraddle),
    gameAntiBankingTime: this.parseInt(source.antiBankingTime)
  }
}

function getUserStateInfo(this: TableConnector, response: any) {
  const source = response.classObj

  const userSeats = getUserSeatInfo.call(this, response)
  const userSeatId = this.parseInt(source.tableIndex)
  const result = userSeats.find(user => this.parseInt(user.seatId) === userSeatId)?.state || ''

  return result
}

function getStatusName(this: TableConnector, response: any) {
  const source = response.classObj
  if (source.extraTime) {
    return 'extraTime'
  } else if (source.disconnectExtraTime) {
    return 'disconnected'
  } else {
    return 'none'
  }
}

function getUserStatusInfo(this: TableConnector, response: any, gameSpinner) {
  const source = response.classObj
  const result = {
    turnInfo: {
      seatId: null,
      status: 'none'
    },
    timestamp: 0
  }

  result.turnInfo.seatId = this.parseInt(source.tableIndex)
  result.turnInfo.status = getStatusName.call(this, response)
  result.timestamp = source.timestamp

  return result
}
function processInitDetails(this: TableConnector, response: any) {

  const gameState: any = { }
  const uiState: any = { }

  const gameSpinner = getSpinnerInfo.call(this, response)
  const gamePots = getSplitPotsInfo.call(this, response)
  const userSeats = getUserSeatInfo.call(this, response)
  const userNotes = getUserNotesInfo.call(this, response)
  const openCards = getOpenCardsInfo.call(this, response)
  // const userCards = getUserCardsInfo.call(this, response)
  const gameChips = getGameChipsInfo.call(this, response)
  const flopState = getFlopStateInfo.call(this, response)
  const dealSeatId = getDealerSeatIdInfo.call(this, response)
  const sitOutOptions = getSitOutInfo.call(this, response)
  const waitingListDetails = getWaitingListInfo.call(this, response)
  const gameWinner = getWinnerInfo.call(this, response)
  const userState = getUserStateInfo.call(this, response)
  const userTurnOptions = getTurnInfo.call(this, response)
  const userAdvanceTurnOptions = getAdvanceTurnInfo.call(this, response)

  const userStatus = getUserStatusInfo.call(this, response)

  const {
    gameShowPostBlind,
    showPostBlindCheckbox
  } = getPostBlindInfo.call(this, response)

  const {
    userSeated,
    userInGame,
    userSeatId,
    gameBigBlind,
    gameSmallBlind,
    gameTotalPotAmount,
    gameNumberOfSeats,
    gameNumberOfCards,
    gameAnonymous,
    gameOptionRit,
    gameAntiBankingTime,
    gameOptionStraddle,
    showRitCheckbox,
    showStraddleCheckbox
  } = getGameStateInfo.call(this, response)

  // Game states

  gameState.userSeatId = userSeatId
  gameState.dealSeatId = dealSeatId
  gameState.turnSeatId = gameSpinner.spinnerInfo.turnSeatId
  gameState.openCards = openCards
  // gameState.userCards = userCards
  gameState.gameNumberOfSeats = gameNumberOfSeats
  gameState.gameNumberOfCards = gameNumberOfCards
  gameState.userSeats = userSeats
  gameState.userSeated = userSeated
  gameState.userInGame = userInGame
  gameState.userNotes = userNotes
  gameState.userState = userState
  gameState.flopState = flopState
  gameState.gameChips = gameChips
  gameState.gameAnonymous = gameAnonymous
  gameState.gameOptionRit = gameOptionRit
  gameState.gameOptionStraddle = gameOptionStraddle
  gameState.showRitCheckbox = showRitCheckbox
  gameState.showStraddleCheckbox = showStraddleCheckbox
  gameState.gameTotalPotAmount = gameTotalPotAmount
  gameState.gamePots = gamePots
  gameState.waitingListDetails = waitingListDetails
  gameState.sitOutOptions = sitOutOptions
  gameState.timestamp = response.classObj.timestamp

  // UI states

  uiState.gameShowPostBlind = gameShowPostBlind
  uiState.showPostBlindCheckbox = showPostBlindCheckbox
  uiState.userTurnOptions = userTurnOptions
  uiState.userAdvanceTurnOptions = userAdvanceTurnOptions
  uiState.gameBigBlind = gameBigBlind
  uiState.gameSmallBlind = gameSmallBlind
  uiState.gameAntiBankingTime = gameAntiBankingTime
  uiState.timestamp = response.classObj.timestamp

  this.fireEvent('table-init', gameState)
  this.fireEvent('table-ui', uiState)

  // Animation events

  this.fireEvent('table-spinner', gameSpinner)
  this.fireEvent('table-winner', gameWinner)
  userStatus.status !== 'none' && this.fireEvent('table-user-status', userStatus)
}

async function init(this: TableConnector) {

  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'InitRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      sessionId: session.SESSION_ID,
      messageId: -1
    }
  )

  processInitDetails.call(this, response)

}

export default {
  requestMethod: init
}
