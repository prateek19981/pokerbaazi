import { TableConnector } from '@services'

function processAutoAddOn(this: TableConnector, response: any) {
  const source = response.classObj

  const gameState: any = { }

  gameState.gameAddOn = this.parseBool(source.addonButtonShow)

  gameState.gameReBuyAllowed = false
  gameState.gameAutoReBuyAllowed = false
  gameState.gameAutoDoubleReBuyAllowed = false
  gameState.gameAutoAddOnAllowed = false

  this.fireDataEvent('table-show-add-on', gameState)
}

export default {
  responseHandlers: [{
    triggerAction: 'AddonAutoButtonShowHideResponse',
    processMethod: processAutoAddOn
  }]
}
