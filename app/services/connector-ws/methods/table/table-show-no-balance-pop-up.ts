import { TableConnector } from '../../connector'

function getNoBalancePopUpDetails(this: TableConnector, response: any) {
  const source = response.classObj
  const result: any = { }

  result.visible = this.parseBool(source.showPopup)
  result.time = this.parseString(source.remainingTime)

  return result
}

function processBurstPopup(this: TableConnector, response: any) {
  const result: any = { }

  result.noBalanceDetails = getNoBalancePopUpDetails.call(this, response)
  result.timestamp = response.classObj.timestamp

  // this.fireEvent('table-show-rebuy', result)

  // this.fireEvent(`${eventType}-show-rebuy`, getNoBalancePopUpDetails.call(this, response))
}

function processAutoBurstPopup(this: TableConnector, response: any) {
  const result: any = { }

  result.noBalanceDetails = getNoBalancePopUpDetails.call(this, response)
  result.timestamp = response.classObj.timestamp

  // this.fireEvent('table-show-rebuy', result)

  // this.fireEvent(`${eventType}-show-rebuy`, getNoBalancePopUpDetails.call(this, response))
}

async function showNoBalancePopUp(this: TableConnector) {
  const lobbyConnector = this.getLobbyConnector()
  const session = lobbyConnector.getSession()

  const response: any = await this.emitAsync(
    'BurstPopupRequest', {
      roomId: this.roomId,
      gameType: this.gameType,
      sessionId: session.SESSION_ID,
    }, [{
      triggerAction: 'BurstPopupResponse',
      processMethod: processBurstPopup
    }]
  )
}

export default {
  requestMethod: showNoBalancePopUp,
  responseHandlers: [{
    triggerAction: 'BurstPopupResponse',
    processMethod: processAutoBurstPopup
  }]
}
