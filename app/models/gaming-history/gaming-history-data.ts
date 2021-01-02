import { types } from 'mobx-state-tree'

export const GamingHistoryData = {
  gameType: '',
  selectedInternalRef: '',
  selectedHandIndex: -1,
  handsHistory: {
    totalRecords: 0,
    blinds: '',
    buyIn: '0',
    gameType: '',
    minigamesTypeId: 0,
    startDateTime: '',
    tournamentName: '',
    winLoss: '0',
    hands: [],
    rank: 0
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
  totalRecords: {
    cash: 0,
    tournament: 0,
    session: 0
  },
  offsets: {
    cash: 0,
    tournament: 0,
    session: 0
  },
}
