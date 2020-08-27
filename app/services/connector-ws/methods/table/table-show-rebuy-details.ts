const rebuyHandler = response => {
  if (!response) return {}

  return {
    userRebuyDetails: Object.values(response.userDetails),
    rebuyEntryAmount: response.rebuyEntryAmount,
    rebuyBuyInAmount: response.rebuyBuyInAmount,
    doubleRebuyEntryAmount: response.doubleRebuyEntryAmount,
    doubleRebuyChipsToBeAdded: response.doubleRebuyChipsToBeAdded,
    doubleRebuyBuyInAmount: response.doubleRebuyBuyInAmount,
    chipsToBeAdded: response.chipsToBeAdded,
    totalTimerValue: response.totalTimerValue,
    timeCounter: response.timeCounter,
    availableBalance: response.availableBalance,
  }
}

export default {
  triggerAction: 'RebuyAutoButtonResponse',
  responseHandlers: [
    {
      processMethod: rebuyHandler,
      mobxEventName: 'showReBuyDetails',
    },
  ],
}
