import gql from 'graphql-tag'

export const GET_FREEROLL_LIST = gql`
query ListTournaments($Tab: Tab ) {
    listTournaments(params: { tab: $Tab, lobbyType: FREE_ROLL })
    {
      initTimeStamp
      tournamentList {
  ANNOUNCED {
      tourneyId
      tourneyName
      tourneyShortName
      lateRegEndTime
      bountyTournament
      multiDay
      buyIn
      startTime
      gameId
      status
      firstRankPrize
      serverUrl
      lobbyName
      playerCount
      winAmount
      isEntryTicket
      isPrizeTicket
      prizeTicketsCount
      timerTournament
      parentTournamentId
      featured
      completionTime
      isNGE
      serverId
    }
  STARTING_NEXT {
      tourneyId
      tourneyName
      tourneyShortName
      lateRegEndTime
      bountyTournament
      multiDay
      buyIn
      startTime
      gameId
      status
      firstRankPrize
      serverUrl
      lobbyName
      playerCount
      winAmount
      isEntryTicket
      isPrizeTicket
      prizeTicketsCount
      timerTournament
      parentTournamentId
      featured
      completionTime
      isNGE
      serverId
  }
  STARTING_LATER {
      tourneyId
      tourneyName
      tourneyShortName
      lateRegEndTime
      bountyTournament
      multiDay
      buyIn
      startTime
      gameId
      status
      firstRankPrize
      serverUrl
      lobbyName
      playerCount
      winAmount
      isEntryTicket
      isPrizeTicket
      prizeTicketsCount
      timerTournament
      parentTournamentId
      featured
      completionTime
      isNGE
      serverId
  }
  STARTED {
      tourneyId
      tourneyName
      tourneyShortName
      lateRegEndTime
      bountyTournament
      multiDay
      buyIn
      startTime
      gameId
      status
      firstRankPrize
      serverUrl
      lobbyName
      playerCount
      winAmount
      isEntryTicket
      isPrizeTicket
      prizeTicketsCount
      timerTournament
      parentTournamentId
      featured
      completionTime
      isNGE
      serverId
  }
#   FINISHED {
#       tourneyId
#       tourneyName
#       tourneyShortName
#       lateRegEndTime
#       bountyTournament
#       multiDay
#       buyIn
#       startTime
#       gameId
#       status
#       firstRankPrize
#       serverUrl
#       lobbyName
#       playerCount
#       winAmount
#       isEntryTicket
#       isPrizeTicket
#       prizeTicketsCount
#       timerTournament
#       parentTournamentId
#       featured
#       completionTime
#       isNGE
#       serverId
#   }
  LATE_REG {
      tourneyId
      tourneyName
      tourneyShortName
      lateRegEndTime
      bountyTournament
      multiDay
      buyIn
      startTime
      gameId
      status
      firstRankPrize
      serverUrl
      lobbyName
      playerCount
      winAmount
      isEntryTicket
      isPrizeTicket
      prizeTicketsCount
      timerTournament
      parentTournamentId
      featured
      completionTime
      isNGE
      serverId
  }
  REGISTERED {
      tourneyId
      tourneyName
      tourneyShortName
      lateRegEndTime
      bountyTournament
      multiDay
      buyIn
      startTime
      gameId
      status
      firstRankPrize
      serverUrl
      lobbyName
      playerCount
      winAmount
      isEntryTicket
      isPrizeTicket
      prizeTicketsCount
      timerTournament
      parentTournamentId
      featured
      completionTime
      isNGE
      serverId
  }
      }
  }
}
`