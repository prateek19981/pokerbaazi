import { parseCashGameGroupListData } from './lobby-get-table-group-list'

export default {
  triggerAction: 'RoomRefreshResponse',
  responseHandlers: [
    {
      processMethod: parseCashGameGroupListData,
      mobxEventName: 'refreshCashGameGroup',
    },
  ],
}
