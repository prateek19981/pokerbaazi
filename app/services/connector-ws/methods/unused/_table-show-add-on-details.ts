const getAddOnDetails = (response) => {
  if (!response) return {}
  return {
    addon: response.addon,
    autoRebuyChecked: response.autoRebuyChecked,
    autoDoubleRebuyChecked: response.autoDoubleRebuyChecked,
    autoAddonChecked: response.autoAddonChecked,
    rebuyIn: response.rebuyIn,
    rebuyAleadyGiven: response.rebuyAleadyGiven,
    addonButtonShow: response.addonButtonShow,
    doubleRebuyIn: response.doubleRebuyIn,
  }
}

export default {
  responseHandlers: [{
    triggerAction: 'AddonAutoButtonShowHideResponse',
    mobxEventName: 'showAddOnDetails',
    processMethod: getAddOnDetails,
  }]
}
