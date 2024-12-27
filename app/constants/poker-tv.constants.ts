import { Device } from '@utils'
import { WebViewProps } from 'react-native-webview'
import { translate } from '@translate'
import { colors } from '@theme'

export const TRACK_EVENT_PROGRESS = [100, 75, 50, 25, 0]
export const ANDROID_HARDWARE_LAYER_MIN_VERSION = 22
export const VIDEO_ASPECT_RATIO = 0.5625
export enum TITLE_TYPE {
  mainTitle = 'mainTitle',
  subTitle = 'subTitle',
}

export enum POKER_TV_SECTIONS {
  pokerTv = 'poker_tv',
  learn = 'learn',
}

export enum POKER_TV_SECTION_TYPES {
  carousel = 'carousal',
  series = 'series',
}

export enum POKER_TV_BANNER_CONTENT_TYPE {
  VIDEO = 'video',
  SERIES = 'series',
  SHORT = 'short',
  LIVE = 'live_video',
}

/**
this enum is used for poker video player detail screen.
this dictates wether user is coming in normal flow,
like from home with video tap, or from listing on video tap. (POKER_VIDEO_DETAILS_FROM_TYPE.series)
and other flow like from banners, (POKER_VIDEO_DETAILS_FROM_TYPE.other)
deeplink will have the same flow as of shared screen.
based on which we are suppressing some functionality.
*/
export enum POKER_VIDEO_DETAILS_FROM_TYPE {
  series = 'series',
  other = 'other',
}

export const YOUTUBE_SHORTS_FRAME_HEIGHT = Device.screenHeight - Device.statusBarHeight
export const POKER_TV_SERIES_TAB_BAR_HEIGHT = Device.isIOS ? 44 : 50
export enum POKER_TV_SERIES_CONTENT_TYPE {
  VIDEOS = 'videos',
  SHORTS = 'shorts',
  MIX = 'mix',
}

export enum POKER_TV_SERIES_NAVIGATION_TYPE {
  SERIES = 'series',
  SUB_SERIES = 'subseries',
}

export enum AVAILABLE_LANG {
  en = 'en',
  hi = 'hi',
  both = 'both',
}

const runOnJS = `var element = document.getElementsByClassName('container')[0];
  element.style.position = 'unset';
  element.style.paddingBottom = 'unset';
  true;
`

export const webViewConfig: WebViewProps = {
  renderToHardwareTextureAndroid: true,
  androidLayerType: Device.isAndroid && Device.getAndroidVersion() <= ANDROID_HARDWARE_LAYER_MIN_VERSION ? 'hardware' : 'none',
  javaScriptEnabled: true,
  injectedJavaScript: runOnJS,
  pointerEvents: 'none',
}

export const shareTemplate: { shareMessage: string; shareTitle: string } = {
  shareMessage: `Watched "__VIDEO_TITLE__" on PokerTV? \nWatch Now: __LINK__`,
  shareTitle: translate(`pokerTv.pokerTvMain`),
}

export const shareNpsTemplate: { shareMessage: string; shareTitle: string } = {
  shareMessage: `Caught "__VIDEO_TITLE__" on the National Poker Series India 2025 yet? Don't fold. Watch Now: __LINK__`,
  shareTitle: translate(`pokerTv.pokerTvMain`),
}

export const UpcomingContainerColor = [colors.palette.orangeA00, colors.palette.orangeA00, colors.palette.orange492]
