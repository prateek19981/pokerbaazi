import { RoomHandler } from '../../connector'
import { WINNER_INFO_REQUEST } from '../sfs-connector-methods'
import { Logger } from '@baazi-games/rn-services-logger'

function getUserInfo(this:RoomHandler, username:string) {
  const user = this.userList.find(_user => _user.username === username)
  return {
    seatId: user.seatId,
    balance: user.stake,
    userCards: user.cards
  }
}
function getWinnerInfo(this:RoomHandler, response:any) {
  const result = { winnerInfo: [], timestamp: 0, betChipsInfo: [] }

  const winnerUserList = response.winnerDataList[0].winnerDetails.winnerList

  winnerUserList.forEach(winner => {
    const { seatId, balance, userCards } = getUserInfo.call(this, this.parseString(winner.playerName))

    result.betChipsInfo.push({ seatId, balance })

    result.winnerInfo.push({
      seatId,
      balance,
      userCards,
      winnerProfit: this.parseFloat(winner.actualWinAmount) > 0 ? this.parseFloat(winner.actualWinAmount) : 0,
      isWinTheButton: false
    })
  })

  result.timestamp = response.timestamp
  return result

}

async function processWinnerInfo(this:RoomHandler, response: any) {
  try {
    const gameState: any = {}
    const collectChips: any = {}
    const stopSpinner: any = {}
    const hideState: any = {}

    const winnerInfo = getWinnerInfo.call(this, response)
    // const muckInfo = getMuckInfo.call(this, response)

    gameState.currentBetAmount = 0
    gameState.timestamp = null
    gameState.isHandFinished = true

    hideState.gameHandId = this.parseInt(this.gameHandId)
    hideState.timestamp = null

    collectChips.timestamp = response.timestamp
    stopSpinner.timestamp = response.timestamp

    // Data event
    this.gameState.setState(gameState)
    // Animation events
    this.fireAnimationEvent('table-player-action-hide', hideState)
    this.fireAnimationEvent('table-player-advance-action-hide', hideState)

    this.fireAnimationEvent('table-spinner-timing-hide', collectChips)
    this.fireAnimationEvent('table-move-chips-collect-chips', collectChips)

    this.fireAnimationEvent('table-player-balance', winnerInfo)
    this.fireAnimationEvent('table-move-chips-win-chips', winnerInfo)
    this.fireAnimationEvent('table-winner-show', winnerInfo)
    //
    // muckInfo.forEach(muckData => {
    //   this.fireAnimationEvent('table-player-status', muckData)
    // })
    //
    this.fireAnimationEvent('table-player-tab-timer-hide', hideState)
  } catch (err) {
    Logger.log('Error in winner', err)
  }
}

export default {
  responseHandlers: [{
    triggerAction: WINNER_INFO_REQUEST,
    processMethod: processWinnerInfo
  }]
}
