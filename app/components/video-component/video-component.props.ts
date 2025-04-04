import { ReactNode } from 'react'
import { TextStyle } from 'react-native'

export interface OverlayHiddenProps{
  showDescriptionOnBelowOverlay?: boolean
  isDescriptionBelowBigOverlay?: boolean
  isPlayIconSmall?: boolean
}
export interface OverlayProps extends OverlayHiddenProps{
  title: string
  thumbnail: CustomImageSourceType
  progress?: number
  duration?: string
  numberOfVideos?: string
  showLoadingIndicator?: boolean
  showPlayIcon?: boolean
  showLiveIcon?: boolean
  showProgress?: boolean
  onOverlayPress?: () => void
  overlayPressOpacity?: number
  titleStyle?: TextStyle
  showUpcomingContainer?: boolean
  upcomingDateTime?: string
  showPlayButton?: boolean
  onPressPlayButton?: FunctionType
}

export interface VideoComponentProps {
  overlay: OverlayProps
  type: VideoComponentType
  videoSrc?: string
  PlayerComponent?: ReactNode
  showOverlay?: boolean
  plotlineTestId?: string
  aspectRatio?: number
}

export type VideoComponentType = 'carousel' | 'videos-horizontal-list' | 'videos-vertical-list' | 'videos-playing' | 'shorts-list' | 'sub-series' | 'shorts-playing'

export interface PlayIconCenterProps {
  show: boolean
  isPlayIconSmall?: boolean
  isAbsolute?: boolean
}

export interface LoadingIconProps {
  show: boolean
}

export interface DescriptionRightComponentProps {
  duration: string
  durationBackgroundColor: string
  numberOfVideos: string
  showLive: boolean
  isDescriptionBelowBigOverlay?: boolean
  showUpcomingContainer?: boolean
  upcomingDateTime?: string
  showPlayButton?: boolean
  onPressPlayButton?: FunctionType
}

/** progressValue from 0-100 */
export interface ProgressProps {
  showProgress: boolean
  progressValue: number
}
