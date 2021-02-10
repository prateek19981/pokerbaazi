import { TableConnector } from '@services'

function processWinPercentage(this: TableConnector, response: any) {
  const result = { winPercentages: null, timestamp: 0 }

  result.winPercentages = response.classObj.winPercentages
  result.timestamp = response.classObj.timestamp

  this.fireAnimationEvent('table-win-percentage', result)

}

export default {
  responseHandlers: [{
    triggerAction: 'WinPercentageResponse',
    processMethod: processWinPercentage
  }]
}
