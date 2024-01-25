export const FREEROLL_PRACTICE_TABS = {
  freeroll: {
    name: 'Freerolls',
    label: 'Free Entry Tournaments',
  },
  practice: {
    name: 'PracticeGames',
    label: 'Practice Games',
  },
}

export const HAND_HISTORY_TABS = {
  cashGames: {
    name: 'CashGameHandHistory',
    label: 'CASH GAMES',
  },
  tournaments: {
    name: 'TournamentHandHistory',
    label: 'TOURNAMENTS',
  },
}

export const LEADERBOARD_TABS = {
  cashGames: {
    name: 'CashLeaderboard',
    label: 'Cash Games',
    eventName: 'cash_games'
  },
  tournaments: {
    name: 'TournamentLeaderboard',
    label: 'Tournaments',
    eventName: 'tournaments'
  },
  myLeaderboards: {
    name: 'myLeaderboard',
    label: 'My Leaderboards',
    eventName: 'my_leaderboards'
  },
  myWinnings: {
    name: 'lifetimeWinnings',
    label: 'Lifetime Winnings',
    eventName: 'lifetime_winnings'
  }

}

export const CASH_LEADERBOARD_TABS = {
  holdem: {
    name: 'holdem',
    label: `Hold'em`,
  },
  plo: {
    name: 'plo',
    label: 'PLO-4,5,6',
  },
  myLeaderboards: {
    name: 'myLeaderboard',
    label: 'My Leaderboards',
  },
}

export const CASH_LOBBY_LISTING_SCREENS = ['HomeCashGames', 'HomeCashGamesAof', 'HomeCashGamesSuperHoldem', 'HomeCashGamesFlash', 'HomeCashGamesItemModal', 'HomePrivateGames']
export const TOURNEY_LISTING_SCREENS = ['HomeTourney', 'TAB1', 'TAB2', 'TAB3', 'TAB4', 'HomeTourneyRegistered', 'HomeSitAndGo']
export const PRACTICE_LOBBY_LISTING_SCREENS = ['HomePracticeGames', FREEROLL_PRACTICE_TABS.freeroll.name, FREEROLL_PRACTICE_TABS.practice.name]
export const POKER_SCHOOL_SCREENS = ['PokerSchoolFreeLessons', 'PokerSchoolIndividualCourse', 'PokerSchoolVideoPlayer', 'PokerSchoolFreeQuizzes']

export const GUEST_SCREENS = ['GuestLoginMobileNumber', 'GuestLoginCredentials', 'GuestRegisterInvite']

export const MESSAGE_TYPE = {
  NAVIGATION: 'NAVIGATION',
  GA_EVENT: 'GA_EVENT',
  CT_EVENT: 'CT_EVENT',
  REFRESH_TOKEN: 'REFRESH_TOKEN'
}
