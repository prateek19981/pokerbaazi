import { fixedToDecimal } from '@utils'

import { RoomHandler } from '../../connector'
import { TABLE_EVENT } from '../sfs-connector-methods'

function processWinPercentage(this: RoomHandler, response: any) {
  const result = { winPercentages: {}, gameHandId: null, timestamp: 0 }

  result.gameHandId = this.parseInt(response.gameHandId)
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
      triggerAction: TABLE_EVENT.POKER_ODDS,
      processMethod: processWinPercentage,
    },
  ],
}
