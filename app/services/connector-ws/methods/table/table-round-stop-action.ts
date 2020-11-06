import { TableConnector } from '@services'

function resetGameTable(this: TableConnector, response) {
  return { userCards: [], isPlaying: false }
}

export default {
  responseHandlers: [{
    triggerAction: 'RoundStopResponse',
    mobxEventName: 'resetGameTable',
    processMethod: resetGameTable,
  }]
}
