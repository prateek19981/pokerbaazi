let sendResponse = true
let prvTimerName = ''
let prvTimerCounter = -1

export function timeRemainResponseHandler(response) {
  if (!response) return null
  const res: any = {}

  function getUserTurnOptions() {
    const actionList = response.showList
    const showList: any = {}
    showList.callAmount = response.callAmount
    showList.fold = actionList.fold
    showList.check = actionList.check
    if (actionList.raised) {
      showList.raised = { min: actionList.scrollMinVal, max: actionList.scrollMaxVal }
    } else showList.raised = null
    return showList
  }

  function getTimerName() {
    if (response.extraTime) return 'ExtraTime'
    else if (response.disconnectExtraTime) return 'DisconnectedTime'
    else return 'TurnTime'
  }

  try {
    sendResponse = !(getTimerName() === prvTimerName && response.timerCounter < prvTimerCounter)
    res.whoseTurn = response.tableIndex + ''
    res.totalValue = response.totalTimerValue
    res.timerName = getTimerName()
    res.counter = response.timeCounter
    prvTimerCounter = response.timeCounter
    prvTimerName = getTimerName()
    if (response.playing) res.userTurnOptions = getUserTurnOptions()
  } catch (e) {
    console.info('Error: ', e, ' at timeRemainResponseHandler')
  }

  return res
}

export default {
  triggerAction: 'TimeRemainResponse',
  responseHandlers: [
    {
      processMethod: timeRemainResponseHandler,
      mobxEventName: sendResponse ? 'userTurnRemainingTime' : '',
    },
  ],
}
