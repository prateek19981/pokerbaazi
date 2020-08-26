const addOnLoadHandler = response => {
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
  triggerAction: 'AddonAutoButtonShowHideResponse',
  responseHandlers: [
    {
      processMethod: addOnLoadHandler,
      mobxEventName: 'showAddOnDetails',
    },
  ],
}
