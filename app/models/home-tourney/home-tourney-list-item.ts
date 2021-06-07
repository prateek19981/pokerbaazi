import { IMSTArray, types } from 'mobx-state-tree'
import { RootStoreModel } from '@models'

export const HomeTourneyListItemModel = types.model('TourneyListItem').props({
  id: types.identifier,
  gameType: 2,
  name: ' ',
  buyIn: 0,
  regStartTime: 0,
  regEndTime: 0,
  serverUrl: '',
  serverId: 2,
  playerCount: 32,
  winAmount: 0,
  lobbyId: 2,
  coinType: 1,
  startTime: 0,
  featured: false,
  type: types.optional(types.array(types.number), []),
  status: 1,
  isRebuy: false,
  isAddon: false,
  bpt: false,
  winTheButtons: false,
  timerTournament: false,
  parentTournamentId: 0,
  bountyTournament: false,
  tourneyId: 0,
  multiDay: 0,
  gameId: 1,
  isSatellite: false,
})

export interface HomeTourneyListItemInstance extends IMSTArray<typeof HomeTourneyListItemModel> { }
