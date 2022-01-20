import { TableConnector } from '@services'
import { fixedToDecimal } from '@utils'

function processWinPercentage(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { winPercentages: null, gameHandId: null, timestamp: 0 }

  result.winPercentages = source.winPercentages
  result.gameHandId = this.parseInt(source.playGroupId)
  result.timestamp = source.timestamp

  if (source.tiesPercentages && Object.keys(source.tiesPercentages).length) {
    Object.keys(result.winPercentages).forEach(userId => {
      result.winPercentages[userId] = this.parseFloat(result.winPercentages[userId]) + (this.parseFloat(source.tiesPercentages[userId] || 0) / Object.keys(source.tiesPercentages).length)
      result.winPercentages[userId] = fixedToDecimal(result.winPercentages[userId], 2, true)
    })
  }

  this.fireAnimationEvent('table-win-percentage', result)

}

export default {
  responseHandlers: [{
    triggerAction: 'WinPercentageResponse',
    processMethod: processWinPercentage
  }]
}
