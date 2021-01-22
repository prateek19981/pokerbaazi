import { TableConnector } from '@services'

function processAutoAddOn(this: TableConnector, response: any) {
  const source = response.classObj

  const gameState: any = { }

  const gameAddOn = this.parseBool(source.addonButtonShow)

  // Following states are used only in table menu
  gameState.gameReBuyAllowed = false
  gameState.gameAutoReBuyAllowed = false
  gameState.gameAutoDoubleReBuyAllowed = false
  gameState.gameAutoAddOnAllowed = false

  this.fireDataEvent('table-show-add-on', gameState)

  // Show/Hide addOn button
  if (gameAddOn) {
    this.fireAnimationEvent('table-add-on-action-show', null)
  } else {
    this.fireAnimationEvent('table-add-on-action-hide', null)
  }

}

export default {
  responseHandlers: [{
    triggerAction: 'AddonAutoButtonShowHideResponse',
    processMethod: processAutoAddOn
  }]
}
