import { GAME_ID } from '@constants'
import { RoomHandler } from '../../connector'
import { TABLE_EVENT } from '../sfs-connector-methods'
import { Logger } from '@baazi-games/rn-services-logger'
import { TableConnector } from '@services'

const WINNER_POPUP_TIMEOUT = 2000 // the delay to show the winner popup after legacy winner animation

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

  const winnerUserList = response.winnersData

  winnerUserList.forEach(winner => {
    const { seatId, balance, userCards } = getUserInfo.call(this, this.parseString(winner.userName))

    result.betChipsInfo.push({ seatId, balance })

    result.winnerInfo.push({
      seatId,
      balance,
      userCards,
      winnerProfit: this.parseFloat(winner.cumulativeProfitLoss) > 0 ? this.parseFloat(winner.cumulativeProfitLoss) : 0,
      isWinTheButton: false
    })
  })

  result.timestamp = response.timestamp
  return result

}

function getWinTypeInfo(this: TableConnector, response: any) {
  const result = { winTypeInfo: [], timestamp: 0 }
  response.playersData.forEach(winner => {
    const { seatId } = getUserInfo.call(this, this.parseString(winner.playerName))
    result.winTypeInfo.push({
      seatId,
      winType: this.parseString(winner.handStrength),
      winTypeRIT: this.parseString(winner.handStrengthRit)
    })
  })

  result.timestamp = response.timestamp
  return result
}

function getLoserInfo(this:RoomHandler, winnerInfo:any) {
  const result = []

  const winningSeatIds = []
  winnerInfo.winnerInfo?.forEach((winner) => {
    winningSeatIds.push(winner.seatId)
  })

  this.userList?.forEach((user) => {
    if (!winningSeatIds.includes(user.seatId)) {
      result.push({ seatId: user.seatId, timestamp: winnerInfo.timestamp })
    }
  })

  return result
}

async function processCumulativeWinnerInfo(this:RoomHandler, response: any) {
  try {
    const gameState: any = {}
    const collectChips: any = {}
    const stopSpinner: any = {}
    const hideState: any = {}
    let timeout: any = {}

    const winTypeInfo = getWinTypeInfo.call(this, response)
    const winnerInfo = getWinnerInfo.call(this, response)
    const loserInfo = getLoserInfo.call(this, winnerInfo)

    gameState.currentBetAmount = 0
    gameState.timestamp = null
    gameState.isHandFinished = true

    hideState.gameHandId = this.parseInt(response.gameHandId)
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
    this.fireAnimationEvent('table-win-type-show', winTypeInfo)
    this.fireAnimationEvent('table-winner-show', winnerInfo)

    loserInfo?.forEach((loser) => {
      this.fireAnimationEvent('table-deal-cards-dim-cards', loser)
    })

    this.fireAnimationEvent('table-player-tab-timer-hide', hideState)

    // process if the user is winner
    const userWinType = winTypeInfo?.winTypeInfo?.find(win => win.seatId === this.gameState.userSeatId)
    const userWinner = winnerInfo?.winnerInfo?.find(win => win.seatId === this.gameState.userSeatId)
    const noOfWinners = winnerInfo?.winnerInfo?.length || 0

    // Only show popup when user is one of the winners
    const showWinnerPopup = userWinner && GAME_ID[`${this.gameState.gameId}`]
    if (showWinnerPopup) {
      const winnerData = {
        userWinType,
        noOfWinners,
        winningInBB: this.gameState.gameTotalPotAmount / this.gameState.gameBigBlind,
      }

      // show the popup with delay of 2 seconds
      clearTimeout(timeout)
      timeout = setTimeout(() => {
        this.fireAnimationEvent('table-winner-popup-show', winnerData)
      }, WINNER_POPUP_TIMEOUT)
    }

    // this event will be used show new feature (hand replayer) animation on game table
    if (this.gameState.userSeated) {
      this.fireAnimationEvent('table-user-hand-played', {})
    }

  } catch (err) {
    Logger.log('Error in winner', err)
  }
}

export default {
  responseHandlers: [{
    triggerAction: TABLE_EVENT.CUMULATIVE_WINNER_INFO,
    processMethod: processCumulativeWinnerInfo
  }]
}
