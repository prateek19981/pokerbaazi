import { gql } from '@apollo/client'

const tourneyKeys = `{
  tourneyId
  tourneyName
  tourneyShortName
  lateRegEndTime
  lateRegistrationEndTimeStamp
  bountyTournament
  isMultiDay
  multiDayType
  buyIn
  startTime
  gameId
  status
  firstRankPrize
  serverUrl
  lobbyName
  playerCount
  totalRebuyCount
  totalReentryCount
  winAmount
  isEntryTicket
  isPrizeTicket
  prizeTicketsCount
  timerTournament
  parentTournamentId
  featured
  completionTime
  isNGE
  isSatellite
  winTheButtons
  tabs
  isAddon
  isRebuy
  serverId
  listingImg
  detailsImg
} `

export const GET_TOURNEY_LIST = gql`
  query ListTournaments($Tab: Tab, $Category: [Category], $Format: [Format], $GameType: [GameType], $BuyIn: [BuyIn], $SortBy: SortBy ) {
    listTournaments(params: { tab: $Tab, category: $Category, format: $Format, gameType: $GameType, buyIn: $BuyIn, sortBy: $SortBy, lobbyType: TOURNAMENT }) {
      initTimeStamp
      tournamentList  {
        ANNOUNCED ${tourneyKeys}
        STARTING_NEXT ${tourneyKeys}
        STARTING_LATER ${tourneyKeys}
        STARTED  ${tourneyKeys}
        LATE_REG  ${tourneyKeys}
        REGISTERED  ${tourneyKeys}
        FINISHED  ${tourneyKeys}
      }
    }
  }
`

export const GET_REGISTERED_TOURNEY_LIST = gql`
  query ListTournaments($Tab: Tab, $Category: [Category], $Format: [Format], $GameType: [GameType], $BuyIn: [BuyIn], $SortBy: SortBy ) {
    listTournaments(params: { tab: $Tab, category: $Category, format: $Format, gameType: $GameType, buyIn: $BuyIn, sortBy: $SortBy, lobbyType: TOURNAMENT }) {
      initTimeStamp
      tournamentList  {
        REGISTERED  ${tourneyKeys}
      }
    }
  }
`

export const GET_FREEROLL_LIST = gql`
  query ListTournaments($Tab: Tab ) {
    listTournaments(params: { tab: $Tab, lobbyType: FREE_ROLL }){
      initTimeStamp
      tournamentList {
        ANNOUNCED ${tourneyKeys}
        STARTING_NEXT ${tourneyKeys}
        STARTING_LATER  ${tourneyKeys}
        STARTED  ${tourneyKeys}
        LATE_REG  ${tourneyKeys}
        REGISTERED  ${tourneyKeys}
        FINISHED  ${tourneyKeys}
      }
    }
  }
`

export const GET_REGISTERED_FREEROLL_LIST = gql`
  query ListTournaments($Tab: Tab ) {
    listTournaments(params: { tab: $Tab, lobbyType: FREE_ROLL }){
      initTimeStamp
      tournamentList {
        REGISTERED  ${tourneyKeys}
      }
    }
  }
`
