import * as util from '../../utils'
import { TableConnector } from '@services'

// Here we show winner animation.
function getWinnerBalance(this: TableConnector, response) {
  const data: any = { seatInfo: [] }

  if (response) {
    const indices = response.tableIndex && this.parseString(response.tableIndex).split('|')
    if (indices) {
      const winnerInfo: any = Object.values(response.otherDetails)
      for (const winner of winnerInfo) {
        if (indices.indexOf(this.parseString(winner.tableIndex)) !== -1) {
          data.seatInfo.push({
            seatId: this.parseInt(winner.tableIndex),
            amount: this.parseFloat(winner.tempBetBalance)
          })
        }
      }
    }
  }

  return data
}

function getSeatId(this: TableConnector, playerId, response) {
  if (response && (response.otherDetails || response.otherDetailsRit)) {
    const userInfo: any = Object.values(response.otherDetails) || []
    const userInfoRit: any = Object.values(response.otherDetailsRit) || []

    for (const user of userInfo) {
      if (playerId === this.parseInt(userInfo.userId)) {
        return { seatId: this.parseInt(userInfo.tableIndex), balance: this.parseFloat(userInfo.tempBetBalance), userCards: util.splitCardsUtil.call(this, user.playersCards) }
      }
    }

    for (const user of userInfoRit) {
      if (playerId === this.parseInt(userInfo.userId)) {
        return { seatId: this.parseInt(userInfo.tableIndex), balance: this.parseFloat(userInfo.tempBetBalance), userCards: util.splitCardsUtil.call(this, user.playersCards) }
      }
    }

    return -1
  }

  return -1
}

// FIXME: Fix getWinType

function getWinType(this: TableConnector, response) {
  if (response) {
    const winType = this.parseString(response.winTypeRit) || this.parseString(response.winType)
    return winType.split('|')[0].split("_").join(" ").toUpperCase()
  }

  return null
}

function getConcatenatedRitValues(this: TableConnector, value, ritValue) {
  if (value) {
    const result = this.parseString(value) ? this.parseString(value).split('|') : []
    const resultRit = this.parseString(ritValue) ? this.parseString(ritValue).split('|') : []
    return [...result, ...resultRit]
  }

  return []
}

function getWinnerDetails(this: TableConnector, response) {
  const data: any = { winnerInfo: [] }

  if (response) {
    const winnersInfo = []
    const winningUserId = getConcatenatedRitValues.call(this, response.userId, response.userIdRit)

    data.winnerInfo = winningUserId.map((userId, index) => {
      const { seatId, balance, userCards } = getSeatId.call(this, this.parseInt(userId), response)
      const profit = getConcatenatedRitValues.call(this, response.gameProfit, response.gameProfitRit)[index] || 0
      const winAmount = getConcatenatedRitValues.call(this, response.winAmountNoRake, response.winAmountNoRakeRit)[index] || 0
      const bestHandCards = util.getBestHandOrTableCards.call(this, response, 'bestHandCards')
      const winCards = util.getBestHandOrTableCards.call(this, response, 'tableCards')
      const winnerHandInfo = getWinType.call(this, response)
      return { seatId, profit, winAmount, balance, userCards, bestHandCards, winCards, winnerHandInfo }
    })
  }

  return data
}

// FIXME: Following fuction logic needs to be confirmed
function getAutoMuckCards(this: TableConnector, response) {
  const data: any = { userCards: [] }

  if (response) {
    const winningUserIds = this.parseString(response.userId) ? this.parseString(response.userId).split('|') : '-1'
    const userInfo: any = Object.keys(response.otherDetails)
    for (const user of userInfo) {
      if (this.parseInt(user.autoMuck) === 0 && winningUserIds.indexOf(this.parseString(user.userId)) === -1) {
        data.userCards.push({
          seatId: this.parseInt(user.tableIndex),
          userCards: util.splitCardsUtil.call(this, this.parseString(user.playersCards))
        })
      }
    }
  }

  return data
}

function getUserShowCards(this: TableConnector, response) {
  if (response.showCardDetails) {
    return Object.entries(response.showCardDetails).map(user => {
      return {
        cards: util.splitCardsUtil.call(this, this.parseString(user[1])),
        seatId: getSeatId.call(this, this.parseInt(user[0]), response)
      }
    })
  }

  return {}
}

function getOpenCards(this: TableConnector, response) {
  const data: any = { cards: [] }
  if (response) {
    const { userCards } = getAutoMuckCards.call(this, response)
    const { winnerInfo } = getWinnerDetails.call(this, response)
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
  }

  return data
}

function processWinnerDetails(this: TableConnector, response) {
  const data: any = { timestamp: 0 }

  if (response) {
    data.winnerBalance = getWinnerBalance.call(this, response)
    data.winnerDetails = getWinnerDetails.call(this, response)
    data.openCards = getOpenCards.call(this, response)
    data.timestamp = this.parseInt(response.timestamp)
  }

  this.fireEvent('table-auto-winner-declared', data)

  // this.fireEvent('table-auto-winner-balance', getWinnerBalance.call(this, response))
  // this.fireEvent('table-auto-winner-info', getWinnerDetails.call(this, response))
  // this.fireEvent('table-auto-open-cards', getOpenCards.call(this, response))
  // this.fireEvent('table-auto-collect-table-chips', null)
}

export default {
  responseHandlers: [{
    triggerAction: 'WinnerResponse',
    processMethod: processWinnerDetails
  }]
}
