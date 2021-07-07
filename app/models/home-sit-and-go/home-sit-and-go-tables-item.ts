import { Instance, types } from 'mobx-state-tree'

/**
 * Sit and go table item model.
 */
export const HomeSitAndGoTablesItemModel = types.model('HomeSitAndGoTablesItemModel').props({
  id: types.identifier,
  maxPlayers: 0,
  gameType: 2,
  name: ' ',
  buyIn: 0,
  regStartTime: 0,
  regEndTime: 0,
  serverUrl: '',
  serverId: 2,
  playerCount: 8,
  winAmount: 0,
  lobbyId: 3,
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
  gameId: 2,
  isSatellite: false,
})

type SitAndGoTableItemType = Instance<typeof HomeSitAndGoTablesItemModel>

export interface SitAndGoTableItem extends SitAndGoTableItemType {}
