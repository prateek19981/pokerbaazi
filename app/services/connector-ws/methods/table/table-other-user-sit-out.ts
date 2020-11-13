import { TableConnector } from '@services'

function getPostBlindStatus(this: TableConnector, response: any) {
  const source = response.classObj

  let status = -1
  if (!this.parseBool(source.autoPostBB)) status = 0
  else if (this.parseBool(source.autoPostBB) && !this.parseBool(source.autoPostBBButtonClicked)) status = 1
  else status = 2

  return status

}

function processUserSitAction(this: TableConnector, response: any) {
  const source = response.classObj
  const result: any = { }

  result.userState = 'sitOut'
  // result.isPlaying = false // FIXME: isPlaying will be false when we chooses to sit out.
  result.postBlindStatus = getPostBlindStatus.call(this, response)
  result.seatId = this.parseInt(source.tableIndex)
  result.timestamp = source.timestamp

  // this.fireEvent('table-auto-sit-out', result)

  // this.fireEvent('table-auto-player-state-change', getSitOutDetails.call(this, response))
  // this.fireEvent('table-auto-sit-out-action', setSitOutState.call(this, response))
  // this.fireEvent('table-auto-post-blind-status', getPostBlindStatus.call(this, response))
}

export default {
  responseHandlers: [{
    triggerAction: 'UserSeatActionResponse:sitaction',
    processMethod: processUserSitAction
  }]
}
