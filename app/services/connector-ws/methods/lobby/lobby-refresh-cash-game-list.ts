import { parseCashGameGroupListData } from './lobby-get-table-group-list'

export default {
  responseHandlers: [{
    triggerAction: 'RoomRefreshResponse',
    mobxEventName: 'refreshCashGameGroup',
    processMethod: parseCashGameGroupListData,
  }],
}
