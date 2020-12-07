import { types } from 'mobx-state-tree'

export const GamingHistoryData = {
  gameType: '',
  selectedInternalRef: '',
  selectedHandIndex: -1,
  handsHistory: {
    totalRecords: 0,
    blinds: '',
    buyIn: 0,
    gameType: '',
    minigamesTypeId: 0,
    startDateTime: '',
    tournamentName: '',
    winLoss: 0,
    hands: []
  },
  handHistorySummaryList: [],
  handHistoryDetail: {
    flop: {
      tableCards: [],
      usersAction: []
    },
    preFlop: {
      tableCards: [],
      usersAction: []
    },
    river: {
      tableCards: [],
      usersAction: []
    },
    turn: {
      tableCards: [],
      usersAction: []
    },
  },
}
