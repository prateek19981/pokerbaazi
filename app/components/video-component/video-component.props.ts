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
  showShare?: boolean
  onShare?: () => void
  onOverlayPress?: ()=>void
  overlayPressOpacity?: number
  titleStyle?: TextStyle
}

export interface VideoComponentProps {
  overlay: OverlayProps
  type: VideoComponentType
  videoSrc?: string
  PlayerComponent?: ReactNode
  showOverlay?: boolean
  plotlineTestId?: string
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
}

/** progressValue from 0-100 */
export interface ProgressProps {
  showProgress: boolean
  progressValue: number
}

export interface ShareVideoProps {
  showShare: boolean
  onShare: () => void
}
