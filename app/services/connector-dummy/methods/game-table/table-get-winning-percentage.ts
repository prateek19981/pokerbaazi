import { fixedToDecimal } from '@utils'

import { DummyRoomHandler } from '../../connector'
import { POKER_ODDS } from '../dummy-connector-methods'

function processWinPercentage(this: DummyRoomHandler, response: any) {
  const result = { winPercentages: {}, gameHandId: null, timestamp: 0 }

  result.gameHandId = this.parseInt(this.gameHandId)
  result.timestamp = response.timestamp
  const userIds = response.hands ? Object.keys(response.hands) : []

  if (userIds.length) {
    userIds.forEach((userId) => {
      const userData = response.hands[userId]
      result.winPercentages[userData.seatId - 1] = fixedToDecimal(this.parseFloat(userData.winChance) + this.parseFloat(userData.tiesChance) / userIds.length, 2, true)
    })
  }

  this.fireAnimationEvent('table-win-percentage', result)
}

export default {
  responseHandlers: [
    {
      triggerAction: POKER_ODDS,
      processMethod: processWinPercentage,
    },
  ],
}
