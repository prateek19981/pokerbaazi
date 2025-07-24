import { JSX } from 'react'

export * from './drawer-my-info/drawer-my-info'
export * from './drawer-hand-history/drawer-hand-history'
export * from './drawer-hand-history-session/drawer-hand-history-session'
export * from './drawer-hand-history-item-modal/drawer-hand-history-item-modal'
export * from './drawer-leaderboard/leaderboards'
export * from './drawer-leaderboard/all-leaderboards'
export * from './drawer-leaderboard/leaderboard-info'
export * from './drawer-leaderboard/leaderboard-tournament-tab'
export * from './drawer-leaderboard-user-model/drawer-leaderboard-user-model'
export * from './drawer-leaderboard/leaderboard-cash-listing'
export * from './drawer-leaderboard/leaderboard-user-stats'
export * from './drawer-my-tickets/drawer-my-tickets'
export * from './drawer-my-tickets-details/drawer-my-tickets-details'
export * from './drawer-account-security'
export * from './drawer-change-password/drawer-change-password'
export * from './drawer-kyc-hyperverge/drawer-kyc-hyperverge'
export * from './ofp-drawer-hand-history-session/ofp-drawer-hand-history-session'
export * from './ofp-drawer-hand-history-item-modal/ofp-drawer-hand-history-item-modal'

export * from './lobby-drawer'
export * from './lobby-home'
export * from './lobby-more-refer-a-friend'
export * from './lobby-more'
export * from './home-cash-games'
export * from './home-cash-games-item-modal/home-cash-games-item-modal'
export * from './home-tourney/home-tourney'
export * from './home-tourney-satellite-explanation/home-tourney-satellite-explanation'
export * from './home-navigation-modal/home-navigation-modal'

export * from './home-tourney-sattelites/home-tourney-sattelites'
export * from './home-notifications/home-notifications'
export * from './home-tourney-registered/home-tourney-registered'
export * from './home-sit-and-go/home-sit-and-go'
export * from './home-practice-games/home-practice-games'

export * from './cashier-main/cashier-main'
export * from './cashier-add-cash/cashier-add-cash'
export * from './cashier-transactions-v2/cashier-transactions'
export * from './cashier-transaction-details'
export * from './cashier-withdraw-funds-v2'
export * from './cashier-total-savings'
export * from './withdraw-payment-mode'
export * from './edit-payment-mode'
export * from './account-ledger'
export * from './tax-ledger-reset'
export * from './cashier-add-card/cashier-add-card'
export * from './cashier-add-cash-method/cashier-add-cash-method'
export * from './cashier-locked-amount-details/locked-amount-details'
export * from './cashier-withdraw-bank-account/cashier-bank-account'
export * from './cashier-withdraw-transaction-summary/withdraw-transaction-summary'
export * from './responsible-gaming'
export * from './cashier-offers/cashier-offers'
export * from './cashier-payment-status/cashier-payment-status'
export * from './cashier-net-banking/cashier-net-banking'
export * from './cashier-add-upi/cashier-add-upi'
export * from './cashier-wallet-list/cashier-wallet-list'
export * from './cashier-add-name/cashier-add-name'
export * from './cashier-upi-list/cashier-upi-list'
export * from './cashier-coins-enquiry'
export * from './cashier-tds-certificate/cashier-tds-certificate'
export * from './cashier-gift-card/cashier-gift-card'
export * from './cashier-gift-card-status/cashier-gift-card-status'
export * from './app-settings'
export * from './ofc-all-cash-rewards'
export * from './ofc-leaderboard-coin-balance'
export * from './rg-game-limits'

export * from './poker-set-tables/poker-set-tables'
export * from './poker-special-series/leaderboard/leaderboard-details/leaderboard-details'
export * from './cashier-tds-certificate-preview-modal/cashier-tds-certificate-preview-modal'

export * from './fantasy-game-view'
export * from './ftd-bonus-details'
export * from './authorization'
export * from './personalised-targets-recent-claims'
export * from './personalised-targets-recent-claims-filter-modal'
export * from './personalised-targets-all-tickets'
export * from './personalised-targets-coins-ledger'
export * from './personalised-targets-target-details'
export * from './personalised-targets-expired-targets'
export * from './personalised-target-summary'
export * from './personalised-target-v2'
export * from './personalised-target-details-v2'
export * from './video-player'
export * from './ofc-rewards/ofc-promotion-screen'
export * from './ofc-rewards/all-ofc-screen'
export * from './ofc-claim-reward-popup'
export * from './poy-leaderboard'

export * from './india-leaderboard'
export * from './npc-screen'

export * from './all-state-leaderboard'

export * from './missions'
export * from './start-tutorial'
export * from './poker-shots'
export * from './m-site'

export * from './splash-hand-section'

// Bad Beat Counter
export * from './bad-beat-counter'

// Leaderboard-v2
export * from './drawer-leaderboard-v2'

// Txn Nudge Modal for dashboard
export * from './nudge-modal/nudge-modal'

export * from './aic-screen'
export * from './aic-dashboard'
export * from './aic-discounted-tickets'
export * from './aic-action-history'
export * from './aic-benefits-screen'
export * from './aic-main'

// App Inbox
export * from './app-inbox'
export * from './app-inbox-tabs'

export * from './m-site'
// RAF
export * from './refer-a-friend'
export * from './refer-a-friend'
export * from './raf-with-referral'
export * from './raf-without-referral'
export * from './raf-referred-by'
export * from './game-career/components/game-career-player-rank/game-career-player-rank'
export * from './nps'
export * from './nps-new-updates'
export * from './trophy-and-cabinets/trophy-and-cabinet.styles.ts'
export * from './poker-tv-categories'
export * from './trophy-events'
export * from './aic-congratulations'
export * from './psl'

//My Tickets
export * from './my-ticket-details-v2'
export * from './my-tickets'
export * from './my-ticket-tourney-list'

export const AllScreens = [
  // App Launch Screens
  'AppLaunchMain',
  'AppLaunchMaintenance',
  'AppLaunchNetworkError',

  // PokerTable Screens
  'PokerTableMain',
  'PokerTableReplayer',

  // Lobby Listing Screens
  // Private Tables
  'HomePrivateGamesV2',
  'HomePrivateGamesJoinTable',
  'HomePrivateGamesCreateTable',
  'HomePrivateGamesShareTable',
  'HomePrivateGames',
  'HomePrivateGamesJoinTableModal',
  'HomePrivateGamesCreateTableModal',
  'HomePrivateGamesShareTableModal',
  'HomeFreerollGames',
  'HomeTourneyDetails',
  'HomeTourneyBlindsModal',
  'HomeTourneyBlindsModalV2',
  // OFC
  'HomeOpenFace',
  'HomeOpenFaceItemModal',
  'HomeOpenFaceHtp',

  // Debug Screens
  'DebugModal',
  'ResourceUsageModal',
  'NetworkLogs',

  // Tutorial Screens
  'WelcomeUser',
  'LoadingExperience',

  // Others
  'BrowserView',
  'PostSignupBonus',
  'MoneyMaker',
  'MoneyMakerWinnersFinalTable',
  'MoneyMakerWinnersGallery',
  'Tcoc',
  'TcocLeaderboard',
  'TcocDailyWinners',
  'GameCareer',
  'GameCareerSkillLeaderboard',
  'GameCareerPlayerRank',
  'LobbyWinners',

  // Poker TV
  'PokerTvHome',
  'PokerTvVideoDetails',
  'PokerTvSeriesDetails',
  'PokerTvShorts',
  'PokerTvShortsList',
  'PokerTvVideosList',
  'PokerTvDiscover',
  'PokerTvDiscoverResults',
  'PokerTvPlayersScreen',

  // Game Listing Screens
  'HomeTourneyFinished',

  // Guest Screens
  'GuestActivateLegacyUser',
  'GuestAutoLogout',
  'GuestForgotPassword',
  'GuestLoginCredentials',
  'GuestLoginMobileNumber',
  'GuestOneTimePassword',
  'GuestPasswordExpired',
  'GuestRegisterInvite',
  'GuestResetPassword',
  'GuestResetPasswordSuccess',
  'GuestVerifyMobile',
  'GuestWelcome',

  // Raise a bug
  'RaiseABug',

  // Tournament Winners
  'TournamentWinners',
  'TournamentWinnersAllEvents',
  'TournamentWinnersFinalTable',

  // GOAT Winners
  'GoatWinners',

  // WPT Winners
  'Winners',
  'WinnersAllEvents',
  'WinnersFinalTable',
  // PokerSchool Screens
  'PokerSchoolChapter',
  'PokerSchoolCourses',
  'PokerSchoolFeeds',
  'PokerSchoolFreeLessons',
  'PokerSchoolHome',
  'PokerSchoolIndividualCourse',
  'PokerSchoolQuestionnaire',
  'PokerSchoolFreeQuizzes',
  'PokerSchoolScores',
  'PokerSchoolVideoPlayer',
  'PokerSchoolThankYou',
  'PokerSchoolLearning',
  'PokerSchoolIntro',
  'NPS',
  'NpsStoriesList',
  'PokerShots',
  // NPS Winners
  'NPSDailyWinners',
  'NPSSearchDailyWinners',
  'NPSWinnersFinalTable',
  'NPSNewUpdates',
  'TrophyAndCabinet',

  'TrophyEvents',
  'TrophyCabinetMsite',
  //AIC
  'AicCongratulations',
  'PokerTvCategories',
  'PokerTvSeriesGroup',

  'MyTicketTourneyList'

] as const
export type ScreenType = (typeof AllScreens)[number]

const getScreenResource = (key: ScreenType): JSX.Element | null => {
  switch (key) {
    // App Launch Screens
    case 'AppLaunchMain':
      return require('./app-launch/app-launch-main/app-launch-main').AppLaunchMain
    case 'AppLaunchMaintenance':
      return require('./app-launch/app-launch-maintenance/app-launch-maintenance').AppLaunchMaintenance
    case 'AppLaunchNetworkError':
      return require('./app-launch/app-launch-network-error/app-launch-network-error').AppLaunchNetworkError

    // Poker Table Screens
    case 'PokerTableMain':
      return require('./poker-tables').PokerTableMain
    case 'PokerTableReplayer':
      return require('./poker-table-replayer').PokerTableReplayer

    // Lobby Listing Screens
    // Private Tables
    case 'HomePrivateGamesV2':
      return require('./home-private-games-v2/home-private-games').HomePrivateGamesV2
    case 'HomePrivateGamesJoinTable':
      return require('./home-private-games-v2/components/join-table/join-table').HomePrivateGamesJoinTable
    case 'HomePrivateGamesCreateTable':
      return require('./home-private-games-v2/components/create-table/create-table').HomePrivateGamesCreateTable
    case 'HomePrivateGamesShareTable':
      return require('./home-private-games-v2/components/share-table/share-table').HomePrivateGamesShareTable
    case 'HomePrivateGames':
      return require('./home-private-games/home-private-games').HomePrivateGames
    case 'HomePrivateGamesJoinTableModal':
      return require('./home-private-games/components/join-table/join-table').HomePrivateGamesJoinTableModal
    case 'HomePrivateGamesCreateTableModal':
      return require('./home-private-games/components/create-table/create-table').HomePrivateGamesCreateTableModal
    case 'HomePrivateGamesShareTableModal':
      return require('./home-private-games/components/share-table/share-table').HomePrivateGamesShareTableModal
    case 'HomeFreerollGames':
      return require('./home-freeroll-games/home-freeroll-games').HomeFreerollGames
    case 'HomeTourneyDetails':
      return require('./home-tourney-details/home-tourney-details-wrapper').HomeTourneyDetailsWrapper
    case 'HomeTourneyBlindsModal':
      return require('./home-tourney-blinds-modal/home-tourney-blinds-modal').HomeTourneyBlindsModal
    case 'HomeTourneyBlindsModalV2':
      return require('./home-tourney-blinds-modal-v2/home-tourney-blinds-modal-v2').HomeTourneyBlindsModalV2
    case 'HomeOpenFace':
      return require('./home-open-face/home-open-face').HomeOpenFace
    case 'HomeOpenFaceItemModal':
      return require('./home-open-face-item-modal/home-open-face-item-modal').HomeOpenFaceItemModal
    // OFC
    case 'HomeOpenFaceHtp':
      return require('./home-open-face-htp/home-open-face-htp').HomeOpenFaceHtp

    // Others
    case 'PostSignupBonus':
      return require('./post-signup-bonus/post-signup-bonus').PostSignupBonus
    case 'BrowserView':
      return require('./browser-view/browser-view').BrowserView
    case 'MoneyMaker':
      return require('./money-maker/money-maker').MoneyMaker
    case 'MoneyMakerWinnersFinalTable':
      return require('./money-maker/components/money-maker-winners-final-table/money-maker-winners-final-table').MoneyMakerWinnersFinalTable
    case 'MoneyMakerWinnersGallery':
      return require('./money-maker/money-maker-winners-gallery/money-maker-winners-gallery').MoneyMakerWinnersGallery
    case 'Tcoc':
      return require('./tcoc/tcoc').TCOC
    case 'GameCareer':
      return require('./game-career/game-career').GameCareer
    case 'GameCareerPlayerRank':
      return require('./game-career/components/game-career-player-rank/game-career-player-rank').GameCareerPlayerRank
    case 'GameCareerSkillLeaderboard':
      return require('./game-career-skill-leaderboard/game-career-skill-leaderboard').GameCareerSkillLeaderboard
    case 'LobbyWinners':
      return require('./lobby-winners/lobby-winners').LobbyWinners
    case 'PokerShots':
      return require('./poker-shots/poker-shots').PokerShots

    // Poker TV
    case 'PokerTvHome':
      return require('./poker-tv-home/poker-tv-home').PokerTvHome
    case 'PokerTvVideoDetails':
      return require('./poker-tv-video-details/poker-tv-video-details-v2').PokerTvVideoDetails
    case 'PokerTvSeriesDetails':
      return require('./poker-tv-series-details/poker-tv-series-details').PokerTvSeriesDetails
    case 'PokerTvShorts':
      return require('./poker-tv-shorts/poker-tv-shorts-v2').PokerTvShorts
    case 'PokerTvShortsList':
      return require('./poker-tv-shorts-list/poker-tv-shorts-list').PokerTvShortsList
    case 'PokerTvVideosList':
      return require('./poker-tv-videos-list/poker-tv-videos-list').PokerTvVideosList
    case 'PokerTvDiscover':
      return require('./poker-tv-discover/poker-tv-discover').PokerTvDiscover
    case 'PokerTvDiscoverResults':
      return require('./poker-tv-discover-results/poker-tv-discover-results').PokerTvDiscoverResults
    case 'PokerTvPlayersScreen':
      return require('./poker-tv-players-screen/poker-tv-players-screen').PokerTvPlayersScreen

    // Game Listing Screens
    case 'HomeTourneyFinished':
      return require('./home-tourney/home-tourney-finished').HomeTourneyFinished

    // Debug Screens
    case 'DebugModal':
      return require('./app-debug/debug-modal/debug-modal').DebugModal
    case 'ResourceUsageModal':
      return require('./app-debug/resource-usage-modal/resource-usage-modal').ResourceUsageModal
    case 'NetworkLogs':
      return require('./network-logs/network-logs').NetworkLogs

    // Guest Screens
    case 'GuestActivateLegacyUser':
      return require('./guest-screens/guest-activate-legacy-user').GuestActivateLegacyUser
    case 'GuestAutoLogout':
      return require('./guest-screens/guest-auto-logout').GuestAutoLogout
    case 'GuestForgotPassword':
      return require('./guest-screens/guest-forgot-password').GuestForgotPassword
    case 'GuestLoginCredentials':
      return require('./guest-screens/guest-login-credentials').GuestLoginCredentials
    case 'GuestLoginMobileNumber':
      return require('./guest-screens/guest-login-mobile-number').GuestLoginMobileNumber
    case 'GuestOneTimePassword':
      return require('./guest-screens/guest-one-time-password').GuestOneTimePassword
    case 'GuestPasswordExpired':
      return require('./guest-screens/guest-password-expired').GuestPasswordExpired
    case 'GuestRegisterInvite':
      return require('./guest-screens/guest-register-invite').GuestRegisterInvite
    case 'GuestResetPassword':
      return require('./guest-screens/guest-reset-password').GuestResetPassword
    case 'GuestResetPasswordSuccess':
      return require('./guest-screens/guest-reset-password-success').GuestResetPasswordSuccess
    case 'GuestVerifyMobile':
      return require('./guest-screens/guest-verify-mobile').GuestVerifyMobile
    case 'GuestWelcome':
      return require('./guest-screens/guest-welcome').GuestWelcome

    // Tutorial Screens
    case 'WelcomeUser':
      return require('./welcome-user/welcome-user').WelcomeUser
    case 'LoadingExperience':
      return require('./loading-experience/loading-experience').LoadingExperience

    // Raise a bug
    case 'RaiseABug':
      return require('./raise-a-bug/raise-a-bug').RaiseABug

    // Tournament Winners
    case 'TournamentWinners':
      return require('./tournament-winners/tournament-winners').TournamentWinners

    case 'TournamentWinnersAllEvents':
      return require('./tournament-winners-all-events/tournament-winners-all-events').TournamentWinnersAllEvents

    case 'TournamentWinnersFinalTable':
      return require('./tournament-winners-final-table/tournament-winners-final-table').TournamentWinnersFinalTable

    // GOAT Winners
    case 'GoatWinners':
      return require('./goat-winners/goat-winners').GoatWinners

    //WPT Winners
    case 'Winners':
      return require('./winners/winners').Winners

    case 'WinnersAllEvents':
      return require('./winners-all-events/winners-all-events').WinnersAllEvents

    case 'WinnersFinalTable':
      return require('./winners-final-table/winners-final-table').WinnersFinalTable

    // PokerSchool Screens
    case 'PokerSchoolChapter':
      return require('./poker-school-chapter/poker-school-chapter').PokerSchoolChapter
    case 'PokerSchoolCourses':
      return require('./poker-school-courses/poker-school-courses').PokerSchoolCourses
    case 'PokerSchoolFeeds':
      return require('./poker-school-feeds/poker-school-feeds').PokerSchoolFeeds
    case 'PokerSchoolFreeLessons':
      return require('./poker-school-free-lessons/poker-school-free-lessons').PokerSchoolFreeLessons
    case 'PokerSchoolHome':
      return require('./poker-school-home/poker-school-home').PokerSchoolHome
    case 'PokerSchoolIndividualCourse':
      return require('./poker-school-individual-course/poker-school-individual-course').PokerSchoolIndividualCourse
    case 'PokerSchoolQuestionnaire':
      return require('./poker-school-questionnaire/poker-school-questionnaire').PokerSchoolQuestionnaire
    case 'PokerSchoolFreeQuizzes':
      return require('./poker-school-free-quizzes/poker-school-free-quizzes').PokerSchoolFreeQuizzes
    case 'PokerSchoolScores':
      return require('./poker-school-scores/poker-school-scores').PokerSchoolScores
    case 'PokerSchoolVideoPlayer':
      return require('./poker-school-video-player/poker-school-video-player').PokerSchoolVideoPlayer
    case 'PokerSchoolThankYou':
      return require('./poker-school-video-player/poker-school-thank-you').PokerSchoolThankYou
    case 'PokerSchoolLearning':
      return require('./poker-school-learning/poker-school-learning').PokerSchoolLearning
    case 'PokerSchoolIntro':
      return require('./poker-school-intro/poker-school-intro').PokerSchoolIntro
    // NPS
    case 'NPS':
      return require('./nps/nps').NPS
    case 'NpsStoriesList':
      return require('./nps-stories-list/nps-stories-list').NpsStoriesList
    // NPS winners
    case 'NPSDailyWinners':
      return require('./nps-daily-winners/nps-daily-winners').NPSDailyWinners
    case 'NPSSearchDailyWinners':
      return require('./nps-search-daily-winners/nps-search-daily-winners').NPSSearchDailyWinners
    case 'NPSWinnersFinalTable':
      return require('./nps-winners-final-table/nps-winners-final-table').NPSWinnersFinalTable
    case 'NPSNewUpdates':
      return require('./nps-new-updates/nps-new-updates').NPSNewUpdates
    case 'TrophyAndCabinet':
      return require('./trophy-and-cabinets/trophy-and-cabinet-wrapper').TrophyCabinetWrapper
    case 'TrophyEvents':
      return require('./trophy-events/trophy-events-wrapper').TrophyEventsWrapper
    case 'AicCongratulations':
      return require('./aic-congratulations/aic-congratulations-screen').AicCongratulations
    case 'PokerTvCategories':
      return require('./poker-tv-categories/poker-tv-categories').PokerTvCategories
    case 'PokerTvSeriesGroup':
      return require('./poker-tv-series-group/poker-tv-series-group').PokerTvSeriesGroup
    case 'MyTicketTourneyList':
      return require('./my-ticket-tourney-list/my-ticket-tourney-list').MyTicketTourneyList
    case 'TcocLeaderboard':
      return require('./tcoc/components/leaderboard/leaderboard-info').TcocLeaderboardInfo
    case 'TcocDailyWinners':
      return require('./tcoc-daily-winners/tcoc-daily-winners').TcocDailyWinners
    default:
      return null
  }
}

const ScreenMap = {}

export const getScreen = (key: ScreenType): JSX.Element => {
  if (!ScreenMap[key]) {
    ScreenMap[key] = getScreenResource(key)
  }
  return ScreenMap[key]
}
