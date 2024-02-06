import { ViewStyle } from 'react-native'
import { AnimationObject } from 'lottie-react-native/src/types'
import { Device } from '@baazi-games/rn-utils-device'
import { Lotties } from '@assets'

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

export interface TabItem {
  icon: string
  iconSize?: number
  label: string
  key: string
  isDark?: boolean,
  isLottie?: boolean,
  lottieLight?: AnimationObject,
  lottieDark?: AnimationObject,
  lottieSpeed?: number,
  lottieStyle?: ViewStyle,
}

export interface TabItemsData {
  [key: string]: TabItem
}

export const FooterTabsMain: TabItemsData = {
  Home: {
    icon: 'footer-home',
    label: 'Home',
    key: 'home',
    isLottie: true,
    lottieLight: Lotties.FooterHomeLight,
    lottieDark: Lotties.FooterHomeDark,
    lottieSpeed: 1.7,
    lottieStyle: {
      width: 24,
      height: 24,
      top: -2,
    },
  },
  Rewards: {
    icon: 'footer-refer',
    label: 'Rewards',
    key: 'rewards',
  },
  Referral: {
    icon: 'footer-refer',
    label: 'Invite & Earn',
    key: 'referral',
    isLottie: true,
    lottieLight: Lotties.FooterRefer,
    lottieDark: Lotties.FooterRefer,
    lottieSpeed: 1.5,
    lottieStyle: {
      width: 27,
      height: 27,
      top: -0.5,
    }
  },
  NpsHomeScreen: {
    icon: 'footer-nps',
    label: '',
    key: 'nps-home',
  },
  Winners: {
    icon: 'footer-winners',
    label: 'Winners',
    key: 'winners',
  },
  Career: {
    icon: 'footer-career',
    label: 'My Career',
    key: 'my-career',
  },
  PokerShots: {
    icon: 'footer-poker-shots',
    label: 'PokerShots',
    key: 'poker-shots',
    isDark: true,
    isLottie: true,
    lottieLight: Lotties.FooterPokerShots,
    lottieDark: Lotties.FooterPokerShots,
    lottieSpeed: 1,
    lottieStyle: {
      height: 20,
      width: 20
    }
  },
  PokerTV: {
    icon: 'footer-poker-tv',
    iconSize: 24,
    label: 'Poker TV',
    key: 'poker-tv',
    isDark: true,
    isLottie: true,
    lottieLight: Lotties.FooterPokerTv,
    lottieDark: Lotties.FooterPokerTv,
    lottieSpeed: 2.2,
    lottieStyle: {
      width: 26,
      height: 26,
      top: 0,
    }
  },
  LearnPoker: {
    icon: 'footer-learn-poker',
    iconSize: 24,
    label: 'Learn Poker',
    key: 'learn-poker',
    isDark: true,
    isLottie: true,
    lottieLight: Lotties.FooterLearnPoker,
    lottieDark: Lotties.FooterLearnPoker,
    lottieSpeed: 1,
    lottieStyle: {
      height: 30,
      width: 30,
      top: 0,
    }
  },
  Cashier: {
    icon: 'footer-cashier',
    label: 'Wallet',
    key: 'cashier',
    isLottie: true,
    lottieLight: Lotties.FooterCashierLight,
    lottieDark: Lotties.FooterCashierDark,
    lottieSpeed: 2,
    lottieStyle: {
      width: 36,
      height: 36,
      top: -6,
    }
  },
  More: {
    icon: 'footer-more',
    label: 'More',
    key: 'more',
    isLottie: true,
    lottieLight: Lotties.FooterMenuLight,
    lottieDark: Lotties.FooterMenuDark,
    lottieSpeed: 4,
    lottieStyle: {
      width: 26,
      height: 26,
    },
  },
}
export const FooterTabsFree: TabItemsData = {
  Home: FooterTabsMain.Home,
  Profile: {
    icon: 'footer-profile',
    label: 'Profile',
    key: 'profile',
  },
  Winners: FooterTabsMain.Winners,
  Cashier: FooterTabsMain.Cashier,
  More: FooterTabsMain.More,
}
export const FooterTabsSchool: TabItemsData = {
  Home: {
    icon: 'footer-home',
    label: 'Home',
    key: 'school-home',
  },
  Courses: {
    icon: 'footer-courses',
    label: 'Courses',
    key: 'school-courses',
  },
  PracticeGames: {
    icon: 'footer-free-games',
    label: 'Free Games',
    key: 'practice-games',
  },
  Learning: {
    icon: 'footer-learning',
    label: 'My Learning',
    key: 'school-learning',
  },
  Feeds: {
    icon: 'footer-feeds',
    label: 'feeds',
    key: 'school-feeds',
  }
}

export const MESSAGE_TYPE = {
  NAVIGATION: 'NAVIGATION',
  GA_EVENT: 'GA_EVENT',
  CT_EVENT: 'CT_EVENT',
  REFRESH_TOKEN: 'REFRESH_TOKEN'
}

export const POKER_TV_TABS = {
  pokerTv: {
    name: 'poker_tv',
    label: 'Poker TV'
  },
  learn: {
    name: 'learn',
    label: 'Learn'
  }
}

export const BottomTabScreens = [
  'Home', 'Cashier', 'More', 'MyCareerTab', POKER_TV_TABS.learn.name, POKER_TV_TABS.pokerTv.name,
  'PokerSchoolPracticeGames', 'PokerSchoolHome', 'PokerSchoolCourses', 'PokerSchoolLearning', 'PokerSchoolFeeds', // School Lobby Screens
  'LeaderboardInfo', 'LeaderboardUserStats', 'PersonalisedTargetSummary'
]

if (Device.isSchool) {
  BottomTabScreens.push(FREEROLL_PRACTICE_TABS.freeroll.name, FREEROLL_PRACTICE_TABS.practice.name)
}
