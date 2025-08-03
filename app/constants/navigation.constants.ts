import { FC } from 'react'
import { ViewStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'
import { Lotties } from '@assets'
import { TabScreenProps } from '../screens/home-tourney-details-v3/components'
import { RAF_TAB_NAMES } from './refer-a-friend.constants'
import { PSLTabScreenProps } from '../screens/psl/psl-tab-screen.props'

export const PokerShotsScreens = [
  'CASH_GAME',
  'TOURNAMENTS',
  'GameSessions',
  'performanceAnalysis',
  'opponents',
  'SearchAndCompare',
  'PreflopRange',
  'AnalyseTaggedHandsScreen',
  'My Hands',
  'Rival Hands',
  'EvChartsScreen',
  'EditDeleteTagsScreen',
  'OddsCalculator',
  'SessionDetails',
  'faq',
  'glossary',
  'Summary',
  'Details'
]

export const FREEROLL_PRACTICE_TABS = {
  freeroll: {
    name: 'Freerolls',
    label: 'Free Entry Tournaments'
  },
  practice: {
    name: 'PracticeGames',
    label: 'Practice Games'
  }
}

export const HAND_HISTORY_TABS = {
  cashGames: {
    name: 'CashGameHandHistory',
    label: 'Cash Games'
  },
  tournaments: {
    name: 'TournamentHandHistory',
    label: 'Tournaments'
  },
  ofp: {
    name: 'OFPHandHistory',
    label: 'OFP'
  }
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
    label: 'Hold\'em'
  },
  plo: {
    name: 'plo',
    label: 'PLO-4,5,6'
  },
  myLeaderboards: {
    name: 'myLeaderboard',
    label: 'My Leaderboards'
  }
}

export const CASH_LOBBY_LISTING_SCREENS = [
  'HomeCashGames',
  'HomeCashGamesAof',
  'HomeCashGamesSuperHoldem',
  'HomeCashGamesFlash',
  'HomeCashGamesItemModal',
  'HomePrivateGames',
  'HomeCashGamesBombPot'
]
export const TOURNEY_LISTING_SCREENS = [
  'HomeTourney',
  'TAB1',
  'TAB2',
  'TAB3',
  'TAB4',
  'HomeTourneyRegistered',
  'HomeSitAndGo',
  'ALL',
  'SATELLITES'
]
export const OFC_LISTING_SCREENS = ['HomeOpenFace', 'HomeOpenFaceItemModal']
export const PRACTICE_LOBBY_LISTING_SCREENS = [
  'HomePracticeGames',
  FREEROLL_PRACTICE_TABS.freeroll.name,
  FREEROLL_PRACTICE_TABS.practice.name
]
export const POKER_SCHOOL_SCREENS = [
  'PokerSchoolFreeLessons',
  'PokerSchoolIndividualCourse',
  'PokerSchoolVideoPlayer',
  'PokerSchoolFreeQuizzes'
]
export const GUEST_SCREENS = ['GuestLoginMobileNumber', 'GuestLoginCredentials', 'GuestRegisterInvite']

export interface TabItem {
  icon?: string
  iconActive?: string
  iconInactive?: string
  iconSize?: number
  label: string
  key: string
  isDark?: boolean
  isLottie?: boolean
  lottieLight?: { uri: string }
  lottieDark?: { uri: string }
  lottieSpeed?: number
  lottieStyle?: ViewStyle
}

export interface TabItemsData {
  [key: string]: TabItem
}

export const FooterTabsMain: TabItemsData = {
  Home: {
    iconActive: 'footer-home-active',
    iconInactive: 'footer-home-inactive',
    label: 'Home',
    key: 'home',
    isLottie: true,
    lottieLight: Lotties.FooterHomeLight,
    lottieDark: Lotties.FooterHomeDark,
    lottieSpeed: 1.7,
    lottieStyle: {
      width: 24,
      height: 24,
      top: -2
    }
  },
  Rewards: {
    iconActive: 'footer-refer-active',
    iconInactive: 'footer-refer-inactive',
    label: 'Rewards',
    key: 'rewards'
  },
  Referral: {
    iconActive: 'footer-refer-active',
    iconInactive: 'footer-refer-inactive',
    label: 'Refer a Friend',
    key: 'referral',
    iconSize: 24,
    isLottie: true,
    lottieLight: Lotties.FooterRefer,
    lottieDark: Lotties.FooterRefer,
    lottieSpeed: 2,
    lottieStyle: {
      width: 27,
      height: 27,
      top: -0.5
    }
  },
  MoneyMaker: {
    iconActive: 'money-maker',
    iconInactive: 'money-maker',
    key: 'nps-home',
    label: 'MoneyMaker',
    isDark: true,
    isLottie: true,
    lottieLight: Lotties.MoneyMakerUnSelected,
    lottieDark: Lotties.MoneyMakerSelected,
    lottieSpeed: 1,
    lottieStyle: {
      height: 20,
      width: 20
    }
  },
  NpsHomeScreen: {
    iconActive: 'footer-nps-active',
    iconInactive: 'footer-nps-inactive',
    key: 'nps-home',
    label: 'NPS',
    isDark: true,
    isLottie: true,
    lottieLight: Lotties.NPSHomeLight,
    lottieDark: Lotties.NPSHomeDark,
    lottieSpeed: 1,
    lottieStyle: {
      height: 20,
      width: 20
    }
  },
  NpsHomeScreenPost: {
    iconActive: 'footer-nps-active',
    iconInactive: 'footer-nps-inactive',
    key: 'nps-home',
    label: 'NPC',
    isDark: true,
    isLottie: true,
    lottieLight: Lotties.NPSBottom,
    lottieDark: Lotties.NPSBottomTap,
    lottieSpeed: 1,
    lottieStyle: {
      height: 20,
      width: 20
    }
  },
  PBUpgardeMsite: {
    iconActive: 'footer-nps-active',
    iconInactive: 'footer-nps-inactive',
    key: 'nps-home',
    label: 'Upgrade \'25',
    isDark: true,
    isLottie: true,
    lottieLight: Lotties.PBUpgardeMsiteUnSelected,
    lottieDark: Lotties.PBUpgardeMsiteSelected,
    lottieSpeed: 1,
    lottieStyle: {
      height: 20,
      width: 20
    }
  },
  Tcoc: {
    iconActive: 'pokershots-active',
    iconInactive: 'pokershots-inactive',
    key: 'nps-home',
    label: 'The Circuit',
    isDark: true,
    isLottie: true,
    lottieLight: Lotties.TcocUnSelected,
    lottieDark: Lotties.TcocSelected,
    lottieSpeed: 1,
    lottieStyle: {
      height: 20,
      width: 20
    }
  },
  Winners: {
    iconActive: 'footer-winners-active',
    iconInactive: 'footer-winners-inactive',
    label: 'Winners',
    key: 'winners'
  },
  Career: {
    iconActive: 'footer-career-active',
    iconInactive: 'footer-career-inactive',
    label: 'My Career',
    key: 'my-career'
  },
  PokerShots: {
    iconActive: 'pokershots-active',
    iconInactive: 'pokershots-inactive',
    label: 'Pokershots',
    key: 'poker-shots',
    isLottie: true,
    lottieLight: Lotties.PokerShotsV2,
    lottieDark: Lotties.PokerShotsV2,
    lottieSpeed: 1,
    lottieStyle: {
      height: 20,
      width: 20
    }
  },
  PokerTV: {
    iconActive: 'footer-poker-tv-active1',
    iconInactive: 'footer-poker-tv-inactive1',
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
      top: 0
    }
  },
  LearnPoker: {
    iconActive: 'footer-learn-poker-inactive',
    iconInactive: 'footer-learn-poker-inactive',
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
      top: 0
    }
  },
  Cashier: {
    iconActive: 'footer-cashier-active',
    iconInactive: 'footer-cashier-inactive',
    label: 'Wallet',
    key: 'cashier',
    isLottie: true,
    lottieLight: Lotties.FooterCashierLight,
    lottieDark: Lotties.FooterCashierDark,
    lottieSpeed: 2,
    lottieStyle: {
      width: 36,
      height: 36,
      top: -6
    }
  },
  More: {
    iconActive: 'footer-more-active',
    iconInactive: 'footer-more-inactive',
    label: 'More',
    key: 'more',
    isLottie: true,
    lottieLight: Lotties.FooterMenuLight,
    lottieDark: Lotties.FooterMenuDark,
    lottieSpeed: 4,
    lottieStyle: {
      width: 26,
      height: 26
    }
  }
}
export const FooterTabsFree: TabItemsData = {
  Home: FooterTabsMain.Home,
  Profile: {
    iconActive: 'footer-profile-active',
    iconInactive: 'footer-profile-inactive',
    label: 'Profile',
    key: 'profile'
  },
  Winners: FooterTabsMain.Winners,
  Cashier: FooterTabsMain.Cashier,
  More: FooterTabsMain.More,
  PokerTV: FooterTabsMain.PokerTV,
  LearnPoker: FooterTabsMain.LearnPoker
}
export const FooterTabsSchool: TabItemsData = {
  Home: {
    icon: 'footer-home',
    label: 'Home',
    key: 'school-home'
  },
  Courses: {
    icon: 'footer-courses',
    label: 'Courses',
    key: 'school-courses'
  },
  PracticeGames: {
    icon: 'footer-free-games',
    label: 'Free Games',
    key: 'practice-games'
  },
  Learning: {
    icon: 'footer-learning',
    label: 'My Learning',
    key: 'school-learning'
  },
  Feeds: {
    icon: 'footer-feeds',
    label: 'feeds',
    key: 'school-feeds'
  }
}

export const MESSAGE_TYPE = {
  NAVIGATION: 'NAVIGATION',
  GA_EVENT: 'GA_EVENT',
  CT_EVENT: 'CT_EVENT',
  REFRESH_TOKEN: 'REFRESH_TOKEN',
  GO_BACK: 'GO_BACK',
  VIDEO_EXIT_FULLSCREEN: 'VIDEO_EXIT_FULLSCREEN'
}

export const POKER_TV_TABS = {
  pokerTv: {
    name: 'PokerTvMain',
    label: 'Poker TV'
  },
  learn: {
    name: 'Learn',
    label: 'Learn'
  }
}
export const POKER_TV_TAB_NAME = {
  [POKER_TV_TABS.pokerTv.name]: 'poker_tv',
  [POKER_TV_TABS.learn.name]: 'learn'
}

export const POKER_TV_SERIES_LISTING_TABS: {
  videos: { name: 'VideosSeries'; label: 'Videos' }
  shorts: { name: 'ShortsSeries'; label: 'Bytes' }
} = {
  videos: {
    name: 'VideosSeries',
    label: 'Videos'
  },
  shorts: {
    name: 'ShortsSeries',
    label: 'Bytes'
  }
}

export const SPLASH_HAND_SECTION_TABS = {
  splashWinners: {
    tabKey: 'SplashGlobalWinners',
    name: 'STP-TAB1',
    label: 'Splash Winners'
  },
  myWinnings: {
    tabKey: 'SplashMyWinnings',
    name: 'STP-TAB2',
    label: 'My Winnings'
  },
  faqs: {
    tabKey: 'SplashFAQ',
    name: 'STP-TAB3',
    label: 'FAQ’s'
  }
}

export const BottomTabScreens = [
  'Home',
  'Cashier',
  'More',
  'MyCareerTab',
  'PokerShots',
  POKER_TV_TABS.learn.name,
  POKER_TV_TABS.pokerTv.name,
  'PokerSchoolPracticeGames',
  'PokerSchoolHome',
  'PokerSchoolCourses',
  'PokerSchoolLearning',
  'PokerSchoolFeeds', // School Lobby Screens
  'LeaderboardInfo',
  'LeaderboardUserStats',
  'PersonalisedTargetSummary',
  'Referral',
  'ReferralStack',
  RAF_TAB_NAMES.MY_REFERRALS,
  RAF_TAB_NAMES.NO_REFERRALS,
  RAF_TAB_NAMES.REFERRED_BY,
  'NPS',
  'PokerTvHome',
  ...PokerShotsScreens
]

if (Device.isSchool) {
  BottomTabScreens.push(FREEROLL_PRACTICE_TABS.freeroll.name, FREEROLL_PRACTICE_TABS.practice.name)
}

export const MISSIONS_TABS = {
  active: {
    name: 'MissionsActive',
    label: 'Active'
  },
  rewards: {
    name: 'MissionsRewardsWon',
    label: 'Rewards Won'
  },
  faq: {
    name: 'MissionsFaq',
    label: 'FAQ\'s'
  }
}

export enum TourneyDetailsTabName {
  DetailsTab = 'Details',
  EntriesTab = 'Entries',
  PrizeTab = 'Prize',
  SatellitesTab = 'Satellites',
  QualifiersTab = 'Qualifiers',
  TablesTab = 'Tables',
  BlindStructureTab = 'Blind Structure'
}
export interface ITourneyDetailsV3Tabs {
  name: TourneyDetailsTabName
  component: FC<TabScreenProps>
  label: string
}

export enum PSLHomeTabName {
  About = 'About',
  Overview = 'Schedule',
  Qualifiers = 'Qualifiers',
  Auction = 'Teams',
  League = 'Matches',
}

export enum MyTicketsTabName {
  ActiveTicketsTab = 'Active Tickets',
  PastTicketsTab = 'Past Tickets'
}

export interface IPSLHomeTabs {
  name: PSLHomeTabName
  component: FC<PSLTabScreenProps>
  label: string
}

export const HEADER_HEIGHT = (Device.isIOS ? 44 : 50) + Device.statusBarHeight
export const MY_TICKETS_MAX_BAR_HEIGHT = 240
export const TOURNEY_DETAILS_NAME_CONTAINER_HEIGHT = 100
export const TOURNEY_DETAILS_TAB_OUTER_HEIGHT = 56
export const TOURNEY_DETAILS_TAB_INNER_HEIGHT = 32
export const MY_TICKETS_PADDING_RATIO = 10
export const MY_TICKETS_TOP_PADDING = 155
export const TOURNEY_DETAILS_SCREENS_PADDING = HEADER_HEIGHT + TOURNEY_DETAILS_TAB_OUTER_HEIGHT
export const TOURNEY_DETAILS_DETAILS_PADDING = HEADER_HEIGHT + TOURNEY_DETAILS_NAME_CONTAINER_HEIGHT + TOURNEY_DETAILS_TAB_OUTER_HEIGHT
export const TOURNEY_DETAILS_IMAGE_CONTAINER_HEIGHT =
  HEADER_HEIGHT + TOURNEY_DETAILS_NAME_CONTAINER_HEIGHT + TOURNEY_DETAILS_TAB_OUTER_HEIGHT

//PSL
export const PSL_HOME_BANNER_HEIGHT = 260
export const PSL_HOME_TAB_OUTER_HEIGHT = 56
export const PSL_HOME_TAB_INNER_HEIGHT = 12
