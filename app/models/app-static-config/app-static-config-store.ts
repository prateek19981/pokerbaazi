import { types, flow } from 'mobx-state-tree'

import { Sentry } from '@services'
import { translate } from '@translate'

import { Api } from '../../services/account-api/network/api'
import { GAME_LIST_TYPE } from '@constants'
import { config } from '@config'

export const AppStaticConfigData = {
  chatPhrases: [
    'Thanks Bro',
    'I won. Wow!',
    'I wanna go all-in',
    'Such a big fish',
    'Lucky you',
    'Impossible Call !',
  ],
  voiceMaxDuration: 10,
  bannedState: [
    "Andhra Pradesh",
    "Assam",
    "Odisha",
    "Telangana"
  ],
  suggestedAddCashAmounts: [1000, 3000, 5000],
  registerScreen: {
    title: translate('auth.signUpAndEarnBonus'),
    subTitle: translate('auth.claimYourBonusOnRegistration')
  },
  mainBannersDefault: [
    {
      type: 'freerolls',
      titleOne: 'Free',
      titleTwo: ' Poker Games',
      imageSrc: 'PracticeGames',
      imageUri: '',
      contentTextColor: '#FFFFFF',
      backgroundColor: '#041B67',
      buttonText: 'PLAY NOW',
      free: true,
      locked: false,
      buttonBackgroundColor: '#041B67',
      buttonBorderColor: '#FFFFFF',
      buttonTextColor: '#FFFFFF',
      showEyeButton: false,
      toolTipText:
        'Select your game format, stakes and buy-in.\n\nSit at the table with your chip stack and start playing virtual poker with players around the country.',
      helperText: 'Select your stakes',
      helperText2: '& start playing',
      onTap: {
        type: 'navigation',
        screen: 'HomePracticeGames',
        params: {},
      },
    },
    {
      type: 'cash-game',
      titleOne: 'Real',
      titleTwo: ' Cash Tables',
      imageSrc: 'CashGames',
      imageUri: '',
      contentTextColor: '#FFFFFF',
      backgroundColor: '#0E4335',
      buttonText: 'LOCKED',
      free: true,
      locked: true,
      buttonBackgroundColor: '#0E4335',
      buttonBorderColor: '#FFFFFF',
      buttonTextColor: '#FFFFFF',
      showEyeButton: false,
      toolTipText:
        'Head to tables that are the real deal. Win real cash that you can withdraw straight to your account. \n\n Visit www.pokerbaazi.com to download our full version.',
      helperText: 'Select your stakes',
      helperText2: '& start playing',
      onTap: {},
    },
    {
      type: 'tournaments',
      titleOne: 'Free',
      titleTwo: ' Tournaments',
      imageSrc: 'Tournaments',
      imageUri: '',
      contentTextColor: '#FFFFFF',
      backgroundColor: '#7D75BA',
      buttonText: 'LOCKED',
      free: true,
      locked: true,
      buttonBackgroundColor: '#7D75BA',
      buttonBorderColor: '#FFFFFF',
      buttonTextColor: '#FFFFFF',
      showEyeButton: false,
      toolTipText:
        'Zero buy-in poker tournaments running every 30 minutes that let you win from a pool of ₹30LAC every month. Perfect for beginners.',
      helperText: 'Play for free',
      helperText2: 'Win for real',
      onTap: {},
    },
    {
      type: 'private-tables',
      titleOne: 'Private',
      titleTwo: ' Tables',
      imageSrc: 'PrivateTables',
      imageUri: '',
      contentTextColor: '#FFFFFF',
      backgroundColor: '#AA0202',
      buttonText: 'LOCKED',
      free: true,
      locked: true,
      buttonBackgroundColor: '#AA0202',
      buttonBorderColor: '#FFFFFF',
      buttonTextColor: '#FFFFFF',
      showEyeButton: false,
      toolTipText: 'Invite your friends and set up a home game in a poker variant of your choice!',
      helperText: 'Play with your friends',
      helperText2: '',
      onTap: {},
    },
    {
      type: 'cash-game',
      titleOne: 'Cash',
      titleTwo: ' Games',
      imageSrc: 'CashGames',
      imageUri: '',
      contentTextColor: '#FFFFFF',
      backgroundColor: '#041B67',
      buttonText: 'VIEW ALL',
      buttonBackgroundColor: '#041B67',
      buttonBorderColor: '#FFFFFF',
      buttonTextColor: '#FFFFFF',
      showEyeButton: false,
      toolTipText:
        "Poker games played with a minimum buy-in but not a pre-determined fixed amount. Players start with a chip stack equal to their buy-in amount. Players compete to win other players' chips.",
      helperText: 'Now playing',
      helperText2: '652',
      free: false,
      locked: true,
      onTap: {
        type: 'navigation',
        screen: 'HomeCashGames',
        params: {
          gameListType: GAME_LIST_TYPE.CASH_GAME,
        },
      },
    },
    {
      type: 'tournaments',
      titleOne: 'Tour',
      titleTwo: 'naments',
      imageSrc: 'Tournaments',
      imageUri: '',
      contentTextColor: '#FFFFFF',
      backgroundColor: '#B56089',
      buttonText: 'VIEW ALL',
      buttonBackgroundColor: '#B56089',
      buttonBorderColor: '#FFFFFF',
      buttonTextColor: '#FFFFFF',
      showEyeButton: false,
      toolTipText:
        'Poker games that start at a fixed time and with a pre-determined buy-in. All players start with an equal chip stack and compete to eliminate other players by winning their chips.',
      helperText: 'Tournaments running',
      helperText2: '84',
      free: false,
      locked: true,
      onTap: {
        type: 'navigation',
        screen: 'HomeTourney',
        params: {},
      },
    },
    {
      type: 'freerolls',
      titleOne: 'Freerolls',
      titleTwo: ' & Practice',
      imageSrc: 'Freerolls',
      imageUri: '',
      contentTextColor: '#14151A',
      backgroundColor: '#FD6C66',
      buttonText: 'VIEW ALL',
      buttonBackgroundColor: '#FD6C66',
      buttonBorderColor: '#14151A',
      buttonTextColor: '#14151A',
      showEyeButton: false,
      toolTipText:
        'Freerolls: Poker games that test your skills with zero buy-in tournaments with a guaranteed real money prize-pool credited as RCB. \n\nPractice Zone: Use your practice chips to play at a practice table and try out new strategies.',
      helperText: 'Tournaments running',
      helperText2: '84',
      free: false,
      locked: true,
      onTap: {
        type: 'navigation',
        screen: 'HomePracticeGames',
        params: {},
      },
    },
    {
      type: 'private-tables',
      titleOne: 'Private',
      titleTwo: ' Tables',
      imageSrc: 'PrivateTables',
      imageUri: '',
      contentTextColor: '#FFFFFF',
      backgroundColor: '#AA0202',
      buttonText: 'VIEW ALL',
      buttonBackgroundColor: '#AA0202',
      buttonBorderColor: '#FFFFFF',
      buttonTextColor: '#FFFFFF',
      showEyeButton: false,
      toolTipText: 'Invite your friends and set up a home game in a poker variant of your choice!',
      helperText: 'Play with your friends',
      helperText2: '',
      free: false,
      locked: true,
      onTap: {
        type: 'navigation',
        screen: 'HomePrivateGames',
        params: {},
      },
    },
    {
      type: 'nps',
      titleOne: 'Asian',
      titleTwo: ' Poker Tour 2021',
      imageSrc: 'nps',
      imageUri: '',
      contentTextColor: '#FFFFFF',
      backgroundColor: '#000000',
      buttonText: 'VIEW ALL',
      buttonBackgroundColor: '#000000',
      buttonBorderColor: '#FFFFFF',
      buttonTextColor: '#FFFFFF',
      showEyeButton: false,
      toolTipText:
        'Continental glory and 8 CR+ in 8 days along with 10 Championship Trophies, 3 Championship Rings and a luxury watch!',
      helperText: 'The Glory of Asia',
      helperText2: 'The Spirit of India',
      free: false,
      locked: true,
      onTap: {
        type: 'navigation',
        screen: 'BrowserView',
        params: {
          uri: config.STATIC_SCREENS.APT_SPECIAL_SERIES,
          title: 'APT India',
          headerColor: '#000',
          showHeader: false,
        },
      },
    },
    {
      type: 'sit-and-go',
      titleOne: 'Sit & ',
      titleTwo: 'Go',
      imageSrc: 'sit-and-go',
      imageUri: '',
      contentTextColor: '#FFFFFF',
      backgroundColor: '#0E4335',
      buttonText: 'VIEW ALL',
      buttonBackgroundColor: '#0E4335',
      buttonBorderColor: '#FFFFFF',
      buttonTextColor: '#FFFFFF',
      showEyeButton: false,
      toolTipText:
        'Poker games that run constantly in a tournament format with limited players. A Sit & Go does not have a scheduled starting time and starts as soon as minimum no. of spots required are filled.',
      helperText: 'Quick games',
      helperText2: 'Around the clock',
      free: false,
      locked: true,
      onTap: {
        type: 'navigation',
        screen: 'HomeSitAndGo',
        params: {},
      },
    },
  ]
}

export const AppStaticConfigModel = types
  .model('AppStaticConfig', {
    chatPhrases: types.frozen<string[]>(AppStaticConfigData.chatPhrases),
    voiceMaxDuration: types.frozen<number>(AppStaticConfigData.voiceMaxDuration),
    bannedState: types.frozen<string[]>(AppStaticConfigData.bannedState),
    suggestedAddCashAmounts: types.frozen<number[]>(AppStaticConfigData.suggestedAddCashAmounts),
    mainBanners: types.frozen(AppStaticConfigData.mainBannersDefault),
    registerScreen: types.frozen<any>(AppStaticConfigData.registerScreen),
  })
  .actions((self) => ({
    fetchAppStaticConfig: flow(function* () {
      try {
        const response = yield Api.getAppStaticConfig()
        self.chatPhrases = response?.msg?.chatConfig?.chatPhrases
        self.voiceMaxDuration = response?.msg?.chatConfig?.voiceMaxDuration
        self.bannedState = response?.msg?.cashierConfig?.bannedStates
        self.suggestedAddCashAmounts = response?.msg?.cashierConfig?.suggestedAddCashAmounts
        self.mainBanners = response?.msg?.mainBannersConfig
        self.registerScreen = response?.msg?.registerScreenConfig
      } catch (err) {
        Sentry.log(`Fetch static app config: ${err}`)
      }
    })
  }))
