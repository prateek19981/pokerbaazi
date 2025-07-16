import { gql } from '@apollo/client'

// const tourneyKeys = `{
//   tourneyId
//   tourneyName
//   tourneyShortName
//   lateRegEndTime
//   lateRegistrationEndTimeStamp
//   bountyTournament
//   isMultiDay
//   multiDayType
//   buyIn
//   isSubscriptionEnabled
//   subscribedMemberBuyin
//   startTime
//   gameId
//   status
//   firstRankPrize
//   serverUrl
//   lobbyName
//   playerCount
//   totalRebuyCount
//   totalReentryCount
//   winAmount
//   isEntryTicket
//   isPrizeTicket
//   prizeTicketsCount
//   timerTournament
//   parentTournamentId
//   featured
//   completionTime
//   isNGE
//   isSatellite
//   winTheButtons
//   tabs
//   isAddon
//   isRebuy
//   serverId
//   listingImg
//   detailsImg
// } `

export const GET_TOURNEY_LIST = gql(`
  query ListTournaments($Tab: Tab, $Category: [Category], $Format: [Format], $GameType: [GameType], $BuyIn: [BuyIn], $SortBy: SortBy, $buildType: String ) {
    listTournamentsV3(params: { tab: $Tab, category: $Category, format: $Format, gameType: $GameType, buyIn: $BuyIn, sortBy: $SortBy, lobbyType: TOURNAMENT, buildType: $buildType })
  }
`)

export const GET_FREEROLL_LIST = gql(`
  query ListTournaments($Tab: Tab, $buildType: String ) {
    listTournamentsV3(params: { tab: $Tab, lobbyType: FREE_ROLL, buildType: $buildType })
  }
`)

export const GET_TOURNEY_META_DETAILS = gql(`
  query TournamentDetails($tournamentIds: [Int!]!) {
    tournamentDetails(tournamentIds: $tournamentIds) {
      tournaments {
        tourneyId,
        serverUrl,
        serverId,
        lobbyName,
        gameId,
        tourneyName
      }
    }
  }
`)

export const GET_LINKED_TOURNEYS = gql`
  query LinkedTourneyList($TournamentId: Int!, $buildType: String) {
    listLinkedTournaments(tournamentId: $TournamentId, buildType: $buildType)
  }
`

export const QUERY_MAP = {
  TOURNAMENT: GET_TOURNEY_LIST,
  TOURNAMENT_REGISTERED: GET_TOURNEY_LIST,
  FREE_ROLL: GET_FREEROLL_LIST,
  FREE_ROLL_REGISTERED: GET_FREEROLL_LIST,
  META_DETAILS: GET_TOURNEY_META_DETAILS,
  LINKED_TOURNEYS: GET_LINKED_TOURNEYS
}
