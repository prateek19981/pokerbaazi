import { Logger } from '../../../../utils'
import { Connector } from '../../connector'
import { WINNER_INFO_REQUEST } from '../connector-methods'

function getUserInfo(this: Connector, username: string) {
  const user: any = this.userList.find((_user) => _user.username === username)
  return {
    seatId: user.seatId,
    balance: user.stake,
    userCards: user.cards,
  }
}
function getWinnerInfo(this: Connector, response: any) {
  const result: any = { winnerInfo: [], timestamp: 0, betChipsInfo: [] }

  const winnerUserList = response.winnerDataList[0].winnerDetails.winnerList

  winnerUserList.forEach((winner: any) => {
    const { seatId, balance, userCards } = getUserInfo.call(this, this.parseString(winner.playerName))

    result.betChipsInfo.push({ seatId, balance })

    result.winnerInfo.push({
      seatId,
      balance,
      userCards,
      winnerProfit: this.parseFloat(winner.actualWinAmount) > 0 ? this.parseFloat(winner.actualWinAmount) : 0,
      isWinTheButton: false,
    })
  })

  result.timestamp = response.timestamp
  return result
}

function getWinTypeInfo(this: Connector, response: any) {
  const result: any = { winTypeInfo: [], timestamp: 0, betChipsInfo: [] }

  const winnerUserList = response.winnerDataList[0].winnerDetails.winnerList

  winnerUserList.forEach((winner: any) => {
    const { seatId, balance } = getUserInfo.call(this, this.parseString(winner.playerName))

    result.betChipsInfo.push({ seatId, balance })

    result.winTypeInfo.push({
      seatId,
      winType: winner.userBestHand?.handInfo ?? '',
      winTypeRIT: winner.userBestHand?.ritInfo ?? '',
    })
  })

  result.timestamp = response.timestamp
  return result
}

async function processWinnerInfo(this: Connector, response: any, animate: boolean) {
  try {
    const gameState: any = {}
    const collectChips: any = {}
    const stopSpinner: any = {}
    const hideState: any = {}

    const winnerInfo = getWinnerInfo.call(this, response)

    gameState.currentBetAmount = 0
    gameState.timestamp = null

    hideState.gameHandId = this.parseInt(this.gameHandId)
    hideState.timestamp = null

    collectChips.timestamp = response.timestamp
    stopSpinner.timestamp = response.timestamp

    // Data event
    this.gameState.setState(gameState)

    this.fireAnimationEvent('table-move-chips-collect-chips', collectChips, animate)

    this.fireAnimationEvent('table-player-balance', winnerInfo, animate)
    this.fireAnimationEvent('table-move-chips-win-chips', winnerInfo, animate)
    this.fireAnimationEvent('table-win-type-show', getWinTypeInfo.call(this, response), animate)

    this.fireAnimationEvent('table-winner-show', winnerInfo, animate)
  } catch (err) {
    Logger.log('Error in winner', err)
  }
}

const winnerInfo = {
  responseHandlers: [
    {
      triggerAction: WINNER_INFO_REQUEST,
      processMethod: processWinnerInfo,
    },
  ],
}

export default winnerInfo
