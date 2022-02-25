import { RoomHandler } from '../../connector'
import { fixedToDecimal } from '@utils'
import { POKER_ODDS } from '../sfs-connector-methods'

function processWinPercentage(this: RoomHandler, response: any) {
  const result = { winPercentages: {}, gameHandId: null, timestamp: 0 }

  result.gameHandId = this.parseInt(this.gameHandId)
  result.timestamp = response.timestamp
  if (response.hands && Object.keys(response.hands).length) {
    Object.values(response.hands).forEach(
      (data: { winChance: number; tiesChance: number; hand: Array<string>; seatId: number }) => {
        result.winPercentages[data.seatId - 1] =
          this.parseFloat(data.winChance) +
          this.parseFloat(data.tiesChance) / Object.keys(response.hands).length
        result.winPercentages[data.seatId - 1] = fixedToDecimal(data.winChance, 2, true)
      },
    )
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
