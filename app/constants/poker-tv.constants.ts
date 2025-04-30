import { Device } from '@utils'
import { WebViewProps } from 'react-native-webview'
import { translate } from '@translate'
import { colors } from '@theme'
import { FilterItem } from 'app/screens/poker-tv-discover-results/poker-tv-discover-results.props'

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
  pointerEvents: 'none'
}

export const shareTemplate: { shareMessage: string; shareTitle: string } = {
  shareMessage: 'You have got to check out "__VIDEO_TITLE__" on Poker TV!  __LINK__',
  shareTitle: translate('pokerTv.pokerTvMain')
}

export const shareNpsTemplate: { shareMessage: string; shareTitle: string } = {
  shareMessage: 'Caught "__VIDEO_TITLE__" on the National Poker Series India 2025 yet? Don\'t fold. Watch Now: __LINK__',
  shareTitle: translate('pokerTv.pokerTvMain')
}

export const shareSeriesGroupTemplate: { shareMessage: string; shareTitle: string } = {
  shareMessage: 'You have got to check out "__VIDEO_TITLE__" on Poker TV!  __LINK__',
  shareTitle: translate('pokerTv.pokerTvMain')
}

export const UpcomingContainerColor = [colors.palette.orangeA00, colors.palette.orangeA00, colors.palette.orange492]

// new constants revamp
export enum SECTION_LAYOUT_TYPE { // add your section layout types here.
  TOP_BANNER = 'topBanner',
  CATEGORY = 'category',
  LEARN_WIDGET = 'learnWidget',
  PLAYERS_TAGS = 'playersTags',
  SHORTS_HORIZONTAL = 'shortsHorizontal',
  TAGS = 'tags',
  VIDEO_HORIZONTAL = 'videoHorizontal',
  VIDEO_VERTICAL = 'videoVertical',
  VIDEO_GRID = 'videoGrid',
  VIDEO_HORIZONTAL_TAG = 'videoHorizontalTag', // highlighted_tag
  VIDEO_HORIZONTAL_CAROUSEL = 'videoHorizontalCarousel',
  PREV = 'prev',
  MID_VIDEO_BANNER = 'midVideoBanner'
}

export enum CARD_LAYOUT_TYPE {
  EXPANDED_THUMBNAIL = 'expandedThumbnail',
  TINY_THUMBNAIL = 'tinyThumbnail'
}

export const POKER_TV_DEEPLINKED_SCREENS = [
  'PokerTvSeriesGroup',
  'PokerTvVideoDetails',
  'PokerTvShorts',
  'ShortsSeries',
  'VideosSeries',
  'PokerTvVideosList',
  'PokerTvShortsList',

  'PokerTvSeriesDetails',
  'PokerTvCategories',

  'PokerTvDiscover',
  'PokerTvDiscoverResults',
  'PokerTvPlayersScreen'
]

// animations constant
export const TAB_HEIGHT_SERIES_NAVIGATOR = 42
export const TAB_HEIGHT_FILTER_SERIES_SCREENS = 48
export const HEIGHT_ANIMATION_OFFSET = 50
export const AUTOPAUSE_VIDEO_OFFSET = 100

export const filtersPokerTv: FilterItem[] = [
  { name: 'All', label: 'All' },
  { name: 'Collection', label: 'Collection' },
  { name: 'Players', label: 'Players' },
  { name: 'Tags', label: 'Tags' },
  { name: 'Videos', label: 'Videos' },
  { name: 'Shorts', label: 'Bytes' }
]

export const filtersLearn: FilterItem[] = [
  { name: 'All', label: 'All' },
  { name: 'Collection', label: 'Collection' },
  { name: 'Tags', label: 'Tags' },
  { name: 'Videos', label: 'Videos' },
  { name: 'Shorts', label: 'Bytes' }
]

export const searchSuggestionFeedback = {
  title: 'Suggest a video',
  description: 'Can\'t find what you\'re looking for?\nSuggest a video you\'d like to see on PokerTV!',
  placeHolder: 'Share the video title, event name, or anything poker-related you\'d like to watch!',
  count: 0
}
export const enum SEARCH_CONTENT_GROUP_TYPE {
  VIDEOS= 'videos',
  SHORTS= 'shorts',
  COLLECTION= 'collection',
  TAGS= 'tags',
  PLAYERS= 'players',
}