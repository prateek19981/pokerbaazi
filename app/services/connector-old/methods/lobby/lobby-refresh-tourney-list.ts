import { parseTourneyGroupListData } from './lobby-get-table-group-list'

export default {
  triggerAction: 'TournamentRoomRefreshResponse',
  responseHandlers: [
    {
      processMethod: parseTourneyGroupListData,
      mobxEventName: 'refreshTourneyList',
    },
  ],
}
