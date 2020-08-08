/**
 * Tourney list item model.
 */
import { Instance, SnapshotOut, types } from 'mobx-state-tree'

export const TourneyItemModel = types.model('TourneyListItem').props({
  id: types.identifier,
  maxPlayers: 0,
  gameType: 2,
  name: ' ',
  buyIn: 0,
  regStartTime: 0,
  regEndTime: 0,
  serverURL: '',
  serverId: '2',
  playerCount: 32,
  winAmount: 0,
  lobbyId: 2,
  gameId: 1,
  coinType: 1,
  startTime: 0,
  featured: false,
  roomId: 0,
  type: types.optional(types.array(types.number), []),
  status: 1,
  isRebuy: false,
  isAddon: false,
  bpt: false,
  winTheButtons: false,
  timerTournament: false,
  parentTournamentId: 0,
  bountyTournament: false,
  tournamentId: 0,
  multiDay: 0,
})

type TourneyItemType = Instance<typeof TourneyItemModel>

type TourneyItemSnapshotType = SnapshotOut<typeof TourneyItemModel>
