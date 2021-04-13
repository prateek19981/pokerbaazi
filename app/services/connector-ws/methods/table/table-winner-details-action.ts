import { TableConnector } from '@services'
import { Sentry } from '../../../sentry'
import _ from 'lodash'

// @ts-ignore
function getCardRank(this: TableConnector, rank: string) {
  if (rank === '11') return 'J'
  else if (rank === '12') return 'Q'
  else if (rank === '13') return 'K'
  else if (rank === '14') return 'A'
  else { Sentry.log(`Not found rank in WinnerResponse: ${JSON.stringify({ rank })}`) }
}

// @ts-ignore
function getCardSuit(this: TableConnector, suit: string) {
  if (suit === 'heart') return 'H'
  else if (suit === 'spade') return 'S'
  else if (suit === 'club') return 'C'
  else if (suit === 'diamond') return 'D'
  else { Sentry.log(`Not found suit in WinnerResponse: ${JSON.stringify({ suit })}`) }
}

function getFormattedCards(this: TableConnector, cards: any) {
  const result = []

  if (cards) {
    _.uniq(cards.split('~').toString().split('|')).toString().split(',').forEach(item => {

      if (item) {

        item = this.parseString(item)

        if (item === 'card_back') {
          result.push('CB')
        } else if (item === '0' || item === '1' || item === 'null' || item === 'undefined') {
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

      }
    })
  }

  return result
}

function getWinningHandInfo(this: TableConnector, response: any) {
  const source = response.classObj

  const result: any = { }

  const winType = this.parseString(source.winTypeRit) || this.parseString(source.winType)

  const winningHandData = winType.split('|')[0].split("_").join(" ")

  if (winningHandData) {
    result.winningHand = winningHandData.charAt(0).toUpperCase() + winningHandData.slice(1)
  }

  result.timestamp = source.timestamp

  return result

}

function getUserInfo(this: TableConnector, playerId: number, winnerInfo: any) {
  const isRITWinner = this.parseBool(winnerInfo.runItTwice)
  let userInfo = []

  if (isRITWinner) {
    userInfo = Object.values(winnerInfo.otherDetailsRit || { })
  } else {
    userInfo = Object.values(winnerInfo.otherDetails || { })
  }

  for (const user of userInfo) {
    // Use tableIndex instead of userId once changes are deployed for winner animation
    if (playerId === this.parseInt(user.userId)) {
      return {
        seatId: this.parseInt(user.tableIndex),
        balance: this.parseFloat(user.tempBetBalance),
        userCards: getFormattedCards.call(this, this.parseString(user.playersCards))
      }
    }
  }

  return { }
}

function getAutoMuckCards(this: TableConnector, response: any) {
  const source = response.classObj
  const result = []

  const isRITWinner = this.parseBool(source.runItTwice)

  let winningUserIds = []
  let userInfo = []

  if (isRITWinner) {
    winningUserIds = this.parseString(source.userIdRit)?.split('|') || []
    userInfo = Object.values(source.otherDetailsRit || { })
  } else {
    winningUserIds = this.parseString(source.userId)?.split('|') || []
    userInfo = Object.values(source.otherDetails || { })
  }

  for (const user of userInfo) {
    if (this.parseInt(user.autoMuck) === 0 && winningUserIds?.indexOf(this.parseString(user.userId)) === -1) {
      result.push({
        seatId: this.parseInt(user.tableIndex),
        cards: getFormattedCards.call(this, this.parseString(user.playersCards))
      })
    }
  }

  return result
}

function getSeatId(this: TableConnector, userId: number, response: any) {
  const source = response.classObj

  const isRITWinner = this.parseBool(source.runItTwice)

  const userInfo: any = isRITWinner ? Object.values(source.otherDetailsRit || { }) : Object.values(source.otherDetails || { })

  for (const user of userInfo) {
    if (userId === this.parseInt(user.userId)) {
      return this.parseInt(user.tableIndex)
    }
  }

  return null
}

function getUserShowCards(this: TableConnector, response: any) {
  const source = response.classObj
  const result = []

  if (source.showCardDetails) {
    return Object.entries(source.showCardDetails).map(user => ({
      seatId: getSeatId.call(this, this.parseInt(user[0]), response),
      cards: getFormattedCards.call(this, this.parseString(user[1]))
    }))
  }

  return result
}

function getUserCardsInfo(this: TableConnector, winnerInfo: any[], response: any) {
  const source = response.classObj
  const result = []

  const autoMuckCards = getAutoMuckCards.call(this, response)
  const showCards = getUserShowCards.call(this, response)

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

// To be removed after backend deploy changes for winner animation
function getWinnerProfitInfo(this: TableConnector, profit: string, nonRitProfit: string, index: number) {
  const winnerProfit = this.parseString(profit)?.split('|') || []
  const result = winnerProfit[index] ? Math.abs(this.parseFloat(winnerProfit[index])) : Math.abs(this.parseFloat(winnerProfit[0]))
  return result
}
// To be removed after backend deploy changes for winner animation
function getWinnerAmountInfo(this: TableConnector, amount: string, ritAmount: string, index: number) {
  const winnerAmount = this.parseString(amount)?.split('|') || []
  const result = winnerAmount[index] ? this.parseFloat(winnerAmount[index]) : this.parseFloat(winnerAmount[0])
  return result
}

// Uncomment after backend deploy changes for winner animation

// function getWinnerInfo(this: TableConnector, response: any) {
//   const source = response.classObj
//
//   const result = { winnerInfo: [], userCards: [], timestamp: 0, betChipsInfo: [], isRITWinner: false }
//
//   const isRITWinner = this.parseBool(source.runItTwice)
//   const data = {
//     gameProfitWithIndex: isRITWinner ? source.gameProfitRitWithIndex : source.gameProfitWithIndex,
//     bestHandCards: isRITWinner ? source.dealerWinCardsRit : source.dealerWinCards,
//     userWinCards: isRITWinner ? source.userWinCardsRit : source.userWinCards,
//     // winAmount: isRITWinner ? source.winAmountNoRakeRit : source.winAmountNoRake
//   }
//
//   const winnerInfo = this.parseString(data.gameProfitWithIndex)?.split('|') || []
//   // const winnerHand = getWinningHandInfo.call(this, response)
//   const bestHandCards = getFormattedCards.call(this, this.parseString(data.bestHandCards))
//   const userWinCards = getFormattedCards.call(this, this.parseString(data.userWinCards))
//
//   winnerInfo.forEach((info, index) => {
//     const [seatId, winnerProfit] = info.split(':')
//     const { balance, userCards } = getUserInfo.call(this, this.parseInt(seatId), response.classObj)
//     // No usage of winnerAmount and  winnerHand
//     // const winnerAmount = getWinnerAmountInfo.call(this, this.parseString(data.winAmount), index)
//     result.betChipsInfo.push({ seatId, balance })
//     result.winnerInfo.push({
//       seatId,
//       winnerProfit,
//       // winnerAmount,
//       balance,
//       userCards,
//       bestHandCards,
//       userWinCards,
//       // winnerHand,
//     })
//
//   })
//
//   result.winnerInfo = result.winnerInfo.filter(info => info.winnerProfit > 0)
//
//   const userCards = getUserCardsInfo.call(this, result.winnerInfo, response)
//   result.isRITWinner = isRITWinner
//   result.userCards = userCards
//   result.timestamp = source.timestamp
//
//   return result
// }

// Remove this implementation after  backend deploy changes for winner animation
function getWinnerInfo(this: TableConnector, response: any) {
  const source = response.classObj

  const result = { winnerInfo: [], userCards: [], timestamp: 0, betChipsInfo: [], isRITWinner: false }

  const isRITWinner = this.parseBool(source.runItTwice)
  if (isRITWinner) {
    const winningUserIds = this.parseString(source.userIdRit)?.split('|') || []

    winningUserIds.forEach((userId, index) => {
      const { seatId, balance, userCards } = getUserInfo.call(this, this.parseInt(userId), source)

      const winnerHand = getWinningHandInfo.call(this, response)

      const winnerProfit = getWinnerProfitInfo.call(this, this.parseString(source.gameProfitRit), index)

      const winnerAmount = getWinnerAmountInfo.call(this, this.parseString(source.winAmountNoRakeRit), index)

      const bestHandCards = getFormattedCards.call(this, this.parseString(source.dealerWinCardsRit))

      const userWinCards = getFormattedCards.call(this, this.parseString(source.userWinCardsRit))

      result.betChipsInfo.push({ seatId, balance })

      result.winnerInfo.push({
        seatId,
        winnerProfit,
        winnerAmount,
        balance,
        userCards,
        bestHandCards,
        userWinCards,
        winnerHand,
      })
    })
  } else {
    const winningUserIds = this.parseString(source.userId)?.split('|') || []

    winningUserIds.forEach((userId, index) => {
      const { seatId, balance, userCards } = getUserInfo.call(this, this.parseInt(userId), source)

      const winnerHand = getWinningHandInfo.call(this, response)

      const winnerProfit = getWinnerProfitInfo.call(this, this.parseString(source.gameProfit), index)

      const winnerAmount = getWinnerAmountInfo.call(this, this.parseString(source.winAmountNoRake), index)

      const bestHandCards = getFormattedCards.call(this, this.parseString(source.dealerWinCards))

      const userWinCards = getFormattedCards.call(this, this.parseString(source.userWinCards))

      result.betChipsInfo.push({ seatId, balance })

      result.winnerInfo.push({
        seatId,
        winnerProfit,
        winnerAmount,
        balance,
        userCards,
        bestHandCards,
        userWinCards,
        winnerHand,
      })
    })
  }

  result.winnerInfo = result.winnerInfo.filter(info => info.winnerProfit > 0)

  const userCards = getUserCardsInfo.call(this, result.winnerInfo, response)
  result.isRITWinner = isRITWinner
  result.userCards = userCards
  result.timestamp = source.timestamp

  return result
}

function getMuckInfo(this: TableConnector, response: any) {
  const source = response.classObj
  const result = []

  const isRITWinner = this.parseBool(source.runItTwice)

  const userInfo = isRITWinner ? (source.otherDetailsRit || { }) : (source.otherDetails || { })

  for (const user in userInfo) {
    if (this.parseInt(userInfo[user].autoMuck) === 1 && !this.parseBool(userInfo[user].isFoldedUser)) {
      result.push({
        seatId: this.parseInt(userInfo[user].tableIndex),
        status: 'muck',
        timestamp: source.timestamp
      })
    }
  }

  return result
}

function processWinnerDetails(this: TableConnector, response: any) {
  const gameState: any = { }
  const collectChips: any = { }
  const stopSpinner: any = { }
  const hideWinningHand: any = { }
  const hideState: any = { }

  const isRITWinner = this.parseBool(response.classObj.runItTwice)

  const winnerInfo = getWinnerInfo.call(this, response)
  const winnerHand = getWinningHandInfo.call(this, response)
  const muckInfo = getMuckInfo.call(this, response)

  gameState.currentBetAmount = 0
  gameState.timestamp = null

  hideState.timestamp = null

  collectChips.timestamp = response.classObj.timestamp
  stopSpinner.timestamp = response.classObj.timestamp
  hideWinningHand.timestamp = response.classObj.timestamp

  // Data event
  this.fireDataEvent('table-winner-state-update', gameState)

  // Animation events
  if (isRITWinner) {
    this.fireAnimationEvent('table-winning-hand-hide', hideWinningHand)
  }

  this.fireAnimationEvent('table-player-action-hide', hideState)
  this.fireAnimationEvent('table-player-advance-action-hide', hideState)

  // this.fireAnimationEvent('table-move-chips-collect-chips', collectChips)
  this.fireAnimationEvent('table-spinner-timing-hide', collectChips)
  this.fireAnimationEvent('table-move-chips-collect-chips', collectChips)
  this.fireAnimationEvent('table-deal-cards-open-cards', winnerInfo)
  this.fireAnimationEvent('table-player-balance', winnerInfo)
  this.fireAnimationEvent('table-move-chips-win-chips', winnerInfo)
  this.fireAnimationEvent('table-winner-show', winnerInfo)
  this.fireAnimationEvent('table-open-cards-highlight', winnerInfo)
  this.fireAnimationEvent('table-deal-cards-highlight', winnerInfo)

  muckInfo.forEach(muckData => {
    this.fireAnimationEvent('table-player-status', muckData)
  })

  if (winnerHand.winningHand) {
    this.fireAnimationEvent('table-winning-hand-show', winnerHand)
  }

  this.fireAnimationEvent('table-player-tab-timer-hide', hideState)

}

export default {
  responseHandlers: [{
    triggerAction: 'WinnerResponse',
    processMethod: processWinnerDetails
  }]
}
