export interface GameTableTournamentHeaderProps {
  tourneyDetails: {
  prizeAmount: number,
  reEntries: number,
  status: number,
  averageStake: number,
  smallestStake: number,
  largestStake: number,
  lateRegEndTime: number,
  lateRegAvailable: boolean,
  nextLevelIn: number,
  nextLevel: string,
  tourneyName: string,
  currentLevel: string,
  entrants: number,
  tourneyStatus: number,
  isBounty: boolean,
  playersEliminated: number,
  bountyCollected: number,
  addOnCount: number,
  paidPlayers: number,
  rank: string,
  remainingPlayers: number,
  isTourneyOnBreak: boolean
}
  isAddOnAvailable: boolean,
  gameLevel: number
  prizeList
}
