import { colors } from '@theme'
import { config } from '@config'
import { Device } from '@utils'

export const moreFreeConfig = [
  {
    key: 'profile-options',
    items: [
      { key: 'my-profile', title: "", iconColor: colors.palette.red4E, iconName: "", navigateTo: "DrawerMyInfo", navigationParams: {} }
    ]
  },
  {
    key: 'settings-options',
    items: [
      { key: 'play-app-music', showSwitch: true, disabled: false, title: "Play Music On App Launch", iconColor: colors.palette.redFE, iconName: 'more_app_music_icon', navigateTo: "", navigationParams: {} },
      { key: 'game-settings', showSwitch: false, disabled: false, title: "Game Settings", iconColor: colors.palette.blueAFE, iconName: "more_game_settings_icon", navigateTo: "AppSettingsGame", navigationParams: {} },
      { key: 'app-appearance', showSwitch: false, disabled: false, title: "App Appearance", iconColor: colors.palette.green35C, iconName: "more_app_appearance_icon", navigateTo: "AppSettingsTheme", navigationParams: {} },
    ]
  },
  {
    key: 'more-options-1',
    items: [
      { key: 'how-to-play', title: "How To Play Poker", iconColor: colors.palette.orangeFE, iconName: "more_how_to_play_icon", navigateTo: "BrowserView", navigationParams: { uri: config.HOW_TO_PLAY_POKER, title: 'How To Play Poker' } },
      { key: 'baazi-fair-play', title: "Baazi Fair Play", iconColor: colors.palette.blueAFE, iconName: "more_fairplay_icon", navigateTo: "BrowserView", navigationParams: { uri: config.BAAZI_FAIR_PLAY, title: 'Baazi Fair Play', showHeader: false } },
      { key: 'poker-school', title: "Poker School", iconColor: colors.palette.purple57, iconName: "more_poker_school_icon", navigateTo: "BrowserView", navigationParams: { uri: Device.isIOS ? config.POKERBAAZI_SCHOOL : config.POKERBAAZI_SCHOOL_PLAY_STORE, title: 'PokerBaazi School', browserRedirection: 'external' } },
    ]
  },
  {
    key: 'more-options-2',
    items: [
      { key: 'security-&--privacy', title: "Security & Privacy Policy", iconColor: colors.palette.green35C, iconName: "more_privacy_icon", navigateTo: "BrowserView", navigationParams: { uri: config.SECURITY_PRIVACY_POLICY, title: 'Security & Privacy Policy' } },
      { key: 'rng-certification', title: "RNG Certification", iconColor: colors.palette.green35C, iconName: "more_rng_icon", navigateTo: "BrowserView", navigationParams: { uri: config.RNG_CERTIFICATIONS, title: 'RNG Certification' } },
      { key: 'careers', title: "Careers", iconColor: colors.palette.redFE, iconName: "more_careers_icon", navigateTo: "BrowserView", navigationParams: { uri: config.JOBS, title: 'Jobs' } },
    ]
  },
  {
    key: 'more-options-3',
    items: [
      { key: 'logout', title: "Logout", iconColor: colors.palette.red4E, iconName: "more_logout_icon", navigateTo: "", navigationParams: {} },
    ]
  }
]
