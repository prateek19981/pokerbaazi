export * from './drawer-my-info/drawer-my-info'
export * from './drawer-my-info-modal/drawer-my-info-modal'
export * from './drawer-hand-history/drawer-hand-history'
export * from './drawer-hand-history-session/drawer-hand-history-session'
export * from './drawer-hand-history-item-modal/drawer-hand-history-item-modal'
export * from './drawer-leaderboard/leaderboards'
export * from './drawer-leaderboard/all-leaderboards'
export * from './drawer-leaderboard/leaderboard-info'
export * from './drawer-leaderboard/leaderboard-info-type2'
export * from './drawer-leaderboard/leaderboard-tournament-tab'
export * from './drawer-leaderboard-user-model/drawer-leaderboard-user-model'
export * from './drawer-leaderboard/leaderboard-cash-listing'
export * from './drawer-leaderboard/complete-leaderboard-listing/complete-leaderboard-listing'
export * from './drawer-leaderboard/leaderboard-user-stats'
export * from './drawer-my-tickets/drawer-my-tickets'
export * from './drawer-my-tickets-details/drawer-my-tickets-details'
export * from './lobby-game-profile/lobby-game-profile'
export * from './drawer-kyc/drawer-kyc'
export * from './drawer-kyc-details-modal/drawer-kyc-details-modal'
export * from './drawer-account-security/drawer-account-security'
export * from './drawer-change-password/drawer-change-password'
export * from './drawer-kyc-pb/drawer-kyc-pb'
export * from './drawer-add-email/drawer-add-email'
export * from './drawer-kyc-stepwise/drawer-kyc-stepwise'
export * from './drawer-kyc-wrapper/drawer-kyc-wrapper'
export * from './drawer-kyc-hyperverge/drawer-kyc-hyperverge'

export * from './lobby-drawer'
export * from './lobby-home'
export * from './lobby-winners'
export * from './lobby-more-refer-a-friend'
export * from './lobby-more'
export * from './home-cash-games'
export * from './home-cash-games-item-modal/home-cash-games-item-modal'
export * from './home-tourney-details/home-tourney-details'
export * from './home-tourney-blinds-modal/home-tourney-blinds-modal'
export * from './home-tourney-details/components/modal-screen/modal-screen'
export * from './home-tourney/home-tourney'
export * from './home-tourney-satellite-explanation/home-tourney-satellite-explanation'
export * from './home-navigation-modal/home-navigation-modal'
export * from './home-open-face/home-open-face'
export * from './home-tourney-sattelites/home-tourney-sattelites'
export * from './home-notifications/home-notifications'
export * from './home-tourney-registered/home-tourney-registered'
export * from './home-sit-and-go/home-sit-and-go'
export * from './home-practice-games/home-practice-games'

export * from './cashier-main/cashier-main'
export * from './cashier-add-cash/cashier-add-cash'
export * from './cashier-transactions-v2/cashier-transactions'
export * from './cashier-transaction-details'
export * from './cashier-transfer-funds/cashier-transfer-funds'
export * from './cashier-verify-account/cashier-verify-account'
export * from './cashier-withdraw-funds-v2'
export * from './withdraw-payment-mode'
export * from './edit-payment-mode'
export * from './account-ledger'
export * from './tax-ledger-reset'
export * from './cashier-add-card/cashier-add-card'
export * from './cashier-add-cash-method/cashier-add-cash-method'
export * from './cashier-locked-amount-details/locked-amount-details'
export * from './cashier-withdraw-bank-account/cashier-bank-account'
export * from './cashier-withdraw-transaction-summary/withdraw-transaction-summary'
export * from './cashier-responsible-gaming'
export * from './cashier-offers/cashier-offers'
export * from './cashier-balance-details/cashier-balance-details'
export * from './cashier-payment-status/cashier-payment-status'
export * from './cashier-withdraw-loading/cashier-withdraw-loading'
export * from './cashier-net-banking/cashier-net-banking'
export * from './cashier-add-upi/cashier-add-upi'
export * from './cashier-wallet-list/cashier-wallet-list'
export * from './cashier-add-name/cashier-add-name'
export * from './cashier-upi-list/cashier-upi-list'
export * from './cashier-coins-enquiry'
export * from './cashier-coins-enquiry-filter-modal'
export * from './cashier-commission/cashier-commission'
export * from './cashier-tds-certificate/cashier-tds-certificate'
export * from './cashier-gift-card/cashier-gift-card'
export * from './cashier-gift-card-status/cashier-gift-card-status'
export * from './cashier-pan-verified-bonus/cashier-pan-verified-bonus'
export * from './app-settings'

export * from './poker-set-tables/poker-set-tables'
export * from './home-private-games/home-private-games'
export * from './home-private-games/components/join-table/join-table'
export * from './home-private-games/components/create-table/create-table'
export * from './home-private-games/components/share-table/share-table'
export * from './home-private-games-v2/home-private-games'
export * from './home-private-games-v2/components/join-table/join-table'
export * from './home-private-games-v2/components/create-table/create-table'
export * from './home-private-games-v2/components/share-table/share-table'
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
export * from './video-player'

export * from './missions'
export * from './start-tutorial'
export * from './poker-shots'

/**
 * Poker TV Screens
 */
export * from './poker-tv-home'
export * from './poker-tv-video-details'
export * from './poker-tv-series-details'
export * from './poker-tv-shorts'
export * from './poker-tv-shorts-list'
export * from './poker-tv-videos-list'

// Bad Beat Counter
export * from './bad-beat-counter'

// Leaderboard-v2
export * from './drawer-leaderboard-v2'

// Txn Nudge Modal for dashboard
export * from './nudge-modal/nudge-modal'

// Money Maker Screen
export * from './money-maker'

const ScreenMap = {}

const getScreenResource = (key: string) => {
  switch (key) {
    case 'AppLaunchMain':
      return require('./app-launch/app-launch-main/app-launch-main').AppLaunchMain
    case 'AppLaunchMaintenance':
      return require('./app-launch/app-launch-maintenance/app-launch-maintenance').AppLaunchMaintenance
    case 'AppLaunchNetworkError':
      return require('./app-launch/app-launch-network-error/app-launch-network-error').AppLaunchNetworkError

    case 'PokerTableMain':
      return require('./poker-tables').PokerTableMain
    case 'PokerTableReplayer':
      return require('./poker-table-replayer').PokerTableReplayer

    case 'DebugModal':
      return require('./app-debug/debug-modal/debug-modal').DebugModal
    case 'ResourceUsageModal':
      return require('./app-debug/resource-usage-modal/resource-usage-modal').ResourceUsageModal
    case 'BrowserView':
      return require('./browser-view/browser-view').BrowserView
    case 'NetworkLogs':
      return require('./network-logs/network-logs').NetworkLogs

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

    case 'WelcomeUser':
      return require('./welcome-user/welcome-user').WelcomeUser
    case 'LoadingExperience':
      return require('./loading-experience/loading-experience').LoadingExperience

    case 'PostSignupBonus':
      return require('./post-signup-bonus/post-signup-bonus').PostSignupBonus

      // case 'XXXX':
      //   return require('./drawer-my-info/drawer-my-info')
      // case 'XXXX':
      //   return require('./drawer-my-info-modal/drawer-my-info-modal')
      // case 'XXXX':
      //   return require('./drawer-hand-history/drawer-hand-history')
      // case 'XXXX':
      //   return require('./drawer-hand-history-session/drawer-hand-history-session')
      // case 'XXXX':
      //   return require('./drawer-hand-history-item-modal/drawer-hand-history-item-modal')
      // case 'XXXX':
      //   return require('./drawer-leaderboard/leaderboards')
      // case 'XXXX':
      //   return require('./drawer-leaderboard/all-leaderboards')
      // case 'XXXX':
      //   return require('./drawer-leaderboard/leaderboard-info')
      // case 'XXXX':
      //   return require('./drawer-leaderboard/leaderboard-info-type2')
      // case 'XXXX':
      //   return require('./drawer-leaderboard/leaderboard-tournament-tab')
      // case 'XXXX':
      //   return require('./drawer-leaderboard-user-model/drawer-leaderboard-user-model')
      // case 'XXXX':
      //   return require('./drawer-leaderboard/leaderboard-cash-listing')
      // case 'XXXX':
      //   return require('./drawer-leaderboard/complete-leaderboard-listing/complete-leaderboard-listing')
      // case 'XXXX':
      //   return require('./drawer-leaderboard/leaderboard-user-stats')
      // case 'XXXX':
      //   return require('./drawer-my-tickets/drawer-my-tickets')
      // case 'XXXX':
      //   return require('./drawer-my-tickets-details/drawer-my-tickets-details')
      // case 'XXXX':
      //   return require('./lobby-game-profile/lobby-game-profile')
      // case 'XXXX':
      //   return require('./drawer-kyc/drawer-kyc')
      // case 'XXXX':
      //   return require('./drawer-kyc-details-modal/drawer-kyc-details-modal')
      // case 'XXXX':
      //   return require('./drawer-account-security/drawer-account-security')
      // case 'XXXX':
      //   return require('./drawer-change-password/drawer-change-password')
      // case 'XXXX':
      //   return require('./drawer-kyc-pb/drawer-kyc-pb')
      // case 'XXXX':
      //   return require('./drawer-add-email/drawer-add-email')
      // case 'XXXX':
      //   return require('./drawer-kyc-stepwise/drawer-kyc-stepwise')
      // case 'XXXX':
      //   return require('./drawer-kyc-wrapper/drawer-kyc-wrapper')
      // case 'XXXX':
      //   return require('./drawer-kyc-hyperverge/drawer-kyc-hyperverge')
      //
      // case 'XXXX':
      //   return require('./lobby-drawer')
      // case 'XXXX':
      //   return require('./lobby-home')
      // case 'XXXX':
      //   return require('./lobby-winners')
      // case 'XXXX':
      //   return require('./lobby-more-refer-a-friend')
      // case 'XXXX':
      //   return require('./lobby-more')
      // case 'XXXX':
      //   return require('./home-cash-games')
      // case 'XXXX':
      //   return require('./home-cash-games-item-modal/home-cash-games-item-modal')
      // case 'XXXX':
      //   return require('./home-tourney-details/home-tourney-details')
      // case 'XXXX':
      //   return require('./home-tourney-blinds-modal/home-tourney-blinds-modal')
      // case 'XXXX':
      //   return require('./home-tourney-details/components/modal-screen/modal-screen')
      // case 'XXXX':
      //   return require('./home-tourney/home-tourney')
      // case 'XXXX':
      //   return require('./home-tourney-satellite-explanation/home-tourney-satellite-explanation')
      // case 'XXXX':
      //   return require('./home-navigation-modal/home-navigation-modal')
      // case 'XXXX':
      //   return require('./home-open-face/home-open-face')
      // case 'XXXX':
      //   return require('./home-tourney-sattelites/home-tourney-sattelites')
      // case 'XXXX':
      //   return require('./home-notifications/home-notifications')
      // case 'XXXX':
      //   return require('./home-tourney-registered/home-tourney-registered')
      // case 'XXXX':
      //   return require('./home-sit-and-go/home-sit-and-go')
      // case 'XXXX':
      //   return require('./home-practice-games/home-practice-games')
      //
      // case 'XXXX':
      //   return require('./cashier-main/cashier-main')
      // case 'XXXX':
      //   return require('./cashier-add-cash/cashier-add-cash')
      // case 'XXXX':
      //   return require('./cashier-transactions-v2/cashier-transactions')
      // case 'XXXX':
      //   return require('./cashier-transaction-details')
      // case 'XXXX':
      //   return require('./cashier-transfer-funds/cashier-transfer-funds')
      // case 'XXXX':
      //   return require('./cashier-verify-account/cashier-verify-account')
      // case 'XXXX':
      //   return require('./cashier-withdraw-funds-v2')
      // case 'XXXX':
      //   return require('./withdraw-payment-mode')
      // case 'XXXX':
      //   return require('./edit-payment-mode')
      // case 'XXXX':
      //   return require('./account-ledger')
      // case 'XXXX':
      //   return require('./cashier-add-card/cashier-add-card')
      // case 'XXXX':
      //   return require('./cashier-add-cash-method/cashier-add-cash-method')
      // case 'XXXX':
      //   return require('./cashier-locked-amount-details/locked-amount-details')
      // case 'XXXX':
      //   return require('./cashier-withdraw-bank-account/cashier-bank-account')
      // case 'XXXX':
      //   return require('./cashier-withdraw-transaction-summary/withdraw-transaction-summary')
      // case 'XXXX':
      //   return require('./cashier-responsible-gaming')
      // case 'XXXX':
      //   return require('./cashier-offers/cashier-offers')
      // case 'XXXX':
      //   return require('./cashier-balance-details/cashier-balance-details')
      // case 'XXXX':
      //   return require('./cashier-payment-status/cashier-payment-status')
      // case 'XXXX':
      //   return require('./cashier-withdraw-loading/cashier-withdraw-loading')
      // case 'XXXX':
      //   return require('./cashier-net-banking/cashier-net-banking')
      // case 'XXXX':
      //   return require('./cashier-add-upi/cashier-add-upi')
      // case 'XXXX':
      //   return require('./cashier-wallet-list/cashier-wallet-list')
      // case 'XXXX':
      //   return require('./cashier-add-name/cashier-add-name')
      // case 'XXXX':
      //   return require('./cashier-upi-list/cashier-upi-list')
      // case 'XXXX':
      //   return require('./cashier-coins-enquiry')
      // case 'XXXX':
      //   return require('./cashier-coins-enquiry-filter-modal')
      // case 'XXXX':
      //   return require('./cashier-commission/cashier-commission')
      // case 'XXXX':
      //   return require('./cashier-tds-certificate/cashier-tds-certificate')
      // case 'XXXX':
      //   return require('./cashier-gift-card/cashier-gift-card')
      // case 'XXXX':
      //   return require('./cashier-gift-card-status/cashier-gift-card-status')
      // case 'XXXX':
      //   return require('./cashier-pan-verified-bonus/cashier-pan-verified-bonus')
      // case 'XXXX':
      //   return require('./app-settings')
      //
      // case 'XXXX':
      //   return require('./poker-set-tables/poker-set-tables')
      // case 'XXXX':
      //   return require('./home-private-games/home-private-games')
      // case 'XXXX':
      //   return require('./home-private-games/components/join-table/join-table')
      // case 'XXXX':
      //   return require('./home-private-games/components/create-table/create-table')
      // case 'XXXX':
      //   return require('./home-private-games/components/share-table/share-table')
      // case 'XXXX':
      //   return require('./poker-special-series/leaderboard/leaderboard-details/leaderboard-details')
      // case 'XXXX':
      //   return require('./cashier-tds-certificate-preview-modal/cashier-tds-certificate-preview-modal')
      //
      // case 'XXXX':
      //   return require('./fantasy-game-view')
      // case 'XXXX':
      //   return require('./ftd-bonus-details')
      // case 'XXXX':
      //   return require('./authorization')
      // case 'XXXX':
      //   return require('./personalised-targets-recent-claims')
      // case 'XXXX':
      //   return require('./personalised-targets-recent-claims-filter-modal')
      // case 'XXXX':
      //   return require('./personalised-targets-all-tickets')
      // case 'XXXX':
      //   return require('./personalised-targets-coins-ledger')
      // case 'XXXX':
      //   return require('./personalised-targets-target-details')
      // case 'XXXX':
      //   return require('./personalised-targets-expired-targets')
      // case 'XXXX':
      //   return require('./personalised-target-summary')
      // case 'XXXX':
      //   return require('./video-player')
      //
      // case 'XXXX':
      //   return require('./welcome-user')
      // case 'XXXX':
      //   return require('./loading-experience')
      //
      // case 'XXXX':
      //   return require('./missions')
      // case 'XXXX':
      //   return require('./start-tutorial')
      // case 'XXXX':
      //   return require('./poker-shots')
      //
      //
      //   /**
      //    * Poker TV Screens
      //    */
      //
      // case 'XXXX':
      //   return require('./poker-tv-home')
      // case 'XXXX':
      //   return require('./poker-tv-video-details')
      // case 'XXXX':
      //   return require('./poker-tv-video-listing')
      //
      // Bad Beat Counter
      // case 'XXXX':
      //   return require('./bad-beat-counter')
      //
      //   // Leaderboard-v2
      // case 'XXXX':
      //   return require('./drawer-leaderboard-v2')
      //
      // // Txn Nudge Modal for dashboard
      // case 'XXXX':
      //   return require('./nudge-modal/nudge-modal')

    //* ***************************************************************************************
    // POKER SCHOOL SCREENS
    //* ***************************************************************************************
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
    default:
      return null
  }
}

export const getScreen = (key: string) => {
  if (!ScreenMap[key]) {
    ScreenMap[key] = getScreenResource(key)
  }
  return ScreenMap[key]
}
