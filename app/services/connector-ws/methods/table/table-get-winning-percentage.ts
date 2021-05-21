import { TableConnector } from '@services'

function processWinPercentage(this: TableConnector, response: any) {
  const source = response.classObj
  const result = { winPercentages: null, gameHandId: null, timestamp: 0 }

  result.winPercentages = source.winPercentages
  result.gameHandId = this.parseInt(source.playGroupId)
  result.timestamp = source.timestamp

  this.fireAnimationEvent('table-win-percentage', result)

}

export default {
  responseHandlers: [{
    triggerAction: 'WinPercentageResponse',
    processMethod: processWinPercentage
  }]
}
