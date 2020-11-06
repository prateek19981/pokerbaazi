import { TableConnector } from '@services'

function processUserReservedTimerAction(this: TableConnector, response) {
  this.emit('reservedTimerAction', response)
}
export default {
  responseHandlers: [{
    triggerAction: 'UserSeatActionResponse:reservedtimeraction',
    processMethod: processUserReservedTimerAction,
  }]
}
