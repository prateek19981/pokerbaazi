import * as util from '../../utils'
import { TableConnector } from '@services'

function getWinnerBalance(this: TableConnector, response) {
  const data: any = { timestamp: 0, seatInfo: [] }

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

    data.timestamp = this.parseInt(response.timestamp)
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

function getConcatedRitValues(this: TableConnector, value, ritValue) {
  if (value) {
    const result = this.parseString(value) ? this.parseString(value).split('|') : []
    const resultRit = this.parseString(ritValue) ? this.parseString(ritValue).split('|') : []
    return [...result, ...resultRit]
  }

  return []
}

function getWinnerDetails(this: TableConnector, response) {
  const data: any = { timestamp: 0, winnerInfo: [] }

  if (response) {
    const winnersInfo = []
    const winningUserId = getConcatedRitValues.call(this, response.userId, response.userIdRit)

    data.winnerInfo = winningUserId.map((userId, index) => {
      const { seatId, balance, userCards } = getSeatId.call(this, this.parseInt(userId), response)
      const profit = getConcatedRitValues.call(this, response.gameProfit, response.gameProfitRit)[index] || 0
      const winAmount = getConcatedRitValues.call(this, response.winAmountNoRake, response.winAmountNoRakeRit)[index] || 0
      const bestHandCards = util.getBestHandOrTableCards.call(this, response, 'bestHandCards')
      const winCards = util.getBestHandOrTableCards.call(this, response, 'tableCards')
      const winnerHandInfo = getWinType.call(this, response)
      return { seatId, profit, winAmount, balance, userCards, bestHandCards, winCards, winnerHandInfo }
    })

    data.timestamp = this.parseInt(response.timestamp)
  }

  return data
}

// function getWinnerDetails(this: TableConnector, response) {
//   const data: any = { timestamp: 0 }
//
//   function getHandRankAndInfo(this: TableConnector, identifier) {
//     const winType = this.parseString(response.winType)
//     if (!winType) return ''
//     if (winType.indexOf('|') === -1) return winType
//     else {
//       const split = winType.split('|')
//       return identifier === 'handRank' ? this.parseString(split[0]) : this.parseString(split[1])
//     }
//   }
//
//   function getUserCards(this: TableConnector, userId, response) {
//     let res: string[] = []
//     const userInfo: any = Object.keys(response.otherDetails)
//
//     for (const user of userInfo) {
//       if (this.parseInt(user.userId) === userId) {
//         res = util.splitCardsUtil.call(this, user.playersCards)
//       }
//     }
//
//     return res
//   }
//
//   function getWinType(this: TableConnector,) {
//     if (response.winType) {
//       const winType = this.parseString(response.winType)
//       if (winType.indexOf('|') === -1) return winType
//       else {
//         return winType.split('|')[1]
//       }
//     }
//
//     return null
//   }
//
//   function getWinAmountFromPot(this: TableConnector,) { return response.winAmountNoRake && response.winAmountNoRake.split('|') }
//
//   function getUserBalance(this: TableConnector, seatId) {
//     if (response.otherDetails) {
//       const userDetails: any = Object.values(response.otherDetails)
//       for (let i = 0; i < userDetails.length; i++) {
//         if (this.parseInt(userDetails[i].tableIndex) === this.parseInt(seatId)) {
//           return this.parseFloat(userDetails[i].tempBetBalance)
//         }
//       }
//     }
//
//     return {}
//   }
//
//
//
//   if (response) {
//     const winnerDataList = []
//     const winnerList = []
//     const winningUserId = response.userId.split('|')
//     winningUserId.map((id, index) => {
//       const profit = getActualWinAmount.call(this)[index] ? getActualWinAmount.call(this)[index] : getActualWinAmount.call(this)[0]
//       const seatId = getSeatId.call(this, this.parseInt(id), response)
//       winnerList.push({
//         seatId,
//         balance: getUserBalance.call(this, seatId),
//         userBestHand: {
//           userCards: getUserCards.call(this, this.parseInt(id), response),
//           tableCards: response.dealerWinCards ? util.getBestHandOrTableCards.call(this, response, 'tableCards') : [],
//           bestHandCards: response.dealerCards ? util.getBestHandOrTableCards.call(this, response, 'bestHandCards') : [],
//           handRank: getHandRankAndInfo.call(this, 'handRank'),
//           handInfo: getHandRankAndInfo.call(this, 'handInfo')
//         },
//         winAmountFromPot: getWinAmountFromPot.call(this)[index],
//         actualWinAmount: Math.round((this.parseInt(Math.abs(profit)) + Number.EPSILON) * 100) / 100
//       })
//     })
//
//     winnerDataList.push({
//       potId: 0,
//       potAmount: this.parseFloat(response.potAmount),
//       potAmountAfterRake: this.parseFloat(response.winAmount),
//       winnerDetails: {
//         winnerList: winnerList,
//         kickerCards: [],
//         winnersHandInfo: getWinType.call(this)
//       }
//     })
//
//     data.winnerInfo = []
//     winnerDataList.forEach(potWinnerDetails => {
//       potWinnerDetails.winnerDetails.winnerList.forEach(user => {
//         data.winnerInfo.push({
//           seatId: this.parseInt(user.seatId),
//           profit: this.parseFloat(user.actualWinAmount),
//           winAmount: this.parseFloat(user.winAmountFromPot),
//           balance: this.parseFloat(user.balance),
//           winnerHandInfo: this.parseString(potWinnerDetails.winnerDetails.winnersHandInfo),
//           userCards: user.userBestHand.userCards ? user.userBestHand.userCards : [],
//           bestHandCards: user.userBestHand.bestHandCards ? user.userBestHand.bestHandCards : [],
//           winCards: user.userBestHand.tableCards ? user.userBestHand.tableCards : []
//         })
//       })
//     })
//
//     data.rit = this.parseBool(response.runItTwice)
//     data.timestamp = this.parseInt(response.timestamp)
//   }
//
//   return data
// }

// FIXME: Following fuction logic needs to be confirmed
function getAutoMuckCards(this: TableConnector, response) {
  const data: any = { timestamp: 0, userCards: [] }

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

    data.timestamp = this.parseInt(response.timestamp)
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
  const data: any = { timestamp: 0, cards: [] }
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

    data.timestamp = this.parseInt(response.timestamp)
  }

  return data
}

function processWinnerDetails(this: TableConnector, response) {
  this.fireEvent('table-auto-collect-table-chips', null)
  this.fireEvent('table-auto-winner-balance', getWinnerBalance.call(this, response))
  this.fireEvent('table-auto-winner-info', getWinnerDetails.call(this, response))
  this.fireEvent('table-auto-open-cards', getOpenCards.call(this, response))
}

export default {
  responseHandlers: [{
    triggerAction: 'WinnerResponse',
    processMethod: processWinnerDetails
  }]
}
