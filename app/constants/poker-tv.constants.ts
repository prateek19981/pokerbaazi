export const TRACK_EVENT_PROGRESS = [100, 75, 50, 25, 0]
export const ANDROID_HARDWARE_LAYER_MIN_VERSION = 22
export const VIDEO_ASPECT_RATIO = 0.5625
export enum TITLE_TYPE {
  mainTitle = 'mainTitle',
  subTitle = 'subTitle',
}

export enum POKER_TV_SECTIONS {
  pokerTv = 'poker_tv',
  learn = 'learn'
}

export enum POKER_TV_SECTION_TYPES {
  carousel = 'carousal',
  series = 'series'
}

export enum POKER_TV_BANNER_CONTENT_TYPE {
  video = 'video',
  series = 'series'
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
  other = 'other'
}
