import { TableConnector } from '@services'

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
    return user.userAction.toLowerCase()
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

function getUserSeatInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result: any = []

  if (source.details) {
    const userInfo: any = Object.values(source.details)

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

function getGameStateInfo(this: TableConnector, response: any) {
  const source = response.classObj

  return {
    gameTotalPotAmount: this.parseInt(source.totalPotAmount),
    userInGame: false,
    userSeated: false,
    userSeatId: -1,
    flopState: 'preFlop'
  }
}

function getUserCardsInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = []

  if (source.details) {
    const userInfo: any = Object.values(source.details)
    for (const user of userInfo) {
      if (!this.parseBool(user.userFold) && !this.parseBool(user.isSitOut) && this.parseBool(user.playersCards) && this.parseInt(user.tableIndex) >= 0) {
        result[parseInt(user.tableIndex)] = getFormattedCards.call(this, this.parseString(user.playersCards))
      }
    }
  }

  return result
}

function getGameChipsInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = []

  if (source.details) {

    const userInfo: any = Object.values(source.details)

    for (const user of userInfo) {
      const amount = parseFloat(user.betAmount)
      const seatId = parseInt(user.tableIndex)
      if (amount) {
        result.push({ seatId, amount })
      }
    }
  }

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

function processSpectatorDetails(this: TableConnector, response: any) {

  const gameState: any = { }

  const userSeats = getUserSeatInfo.call(this, response)
  const userCards = getUserCardsInfo.call(this, response)
  const gameChips = getGameChipsInfo.call(this, response)
  const dealSeatId = getDealerSeatIdInfo.call(this, response)

  const {
    userSeated,
    userInGame,
    userSeatId,
    flopState,
    gameTotalPotAmount
  } = getGameStateInfo.call(this, response)

  gameState.userSeatId = userSeatId
  gameState.dealSeatId = dealSeatId
  gameState.userCards = userCards
  gameState.userSeats = userSeats
  gameState.userSeated = userSeated
  gameState.userInGame = userInGame
  gameState.flopState = flopState
  gameState.gameChips = gameChips
  gameState.gameTotalPotAmount = gameTotalPotAmount
  gameState.timestamp = response.classObj.timestamp

  this.fireEvent('table-game', gameState)

}

export default {
  responseHandlers: [{
    triggerAction: 'SpectatorResponse',
    processMethod: processSpectatorDetails
  }]
}
