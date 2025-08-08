import { WebViewErrorEvent } from 'react-native-webview/lib/WebViewTypes'
import { PLAYER_STATES } from 'react-native-youtube-iframe'
import { DimensionValue } from 'react-native'

export interface CustomYoutubeIframeProps {
  /**
   * Specifies the YouTube Video ID of the video to be played.
   */
  videoId: string

  /**
   * Specifies video title.
   */
  title?: string

  /**
   * Flag to tell the player to play or pause the video.
   */
  play?: boolean

  /**
   * callback for when the player's state changes.
   */
  onChangeState?: (event: string) => void

  /**
   * callback for capturing video elapsed duration
   */
  onVideoProgress?: ({ currentVideoProgress, eventElapsedSec, videoDurationPercentage }) => void

  /**
   * callback for when the player's state changes.
   */
  onChangeStateCustom?: (event: PLAYER_STATES) => void

  /**
   * callback for when the player encountered error.
   */
  onErrorCustom?: (event: WebViewErrorEvent) => void

  /**
   * Specifies the YouTube Video progress of the video to be played.
   */
  videoProgress?: number

  /**
   * Specifies the YouTube Video to be muted.
   */
  mute?: boolean

  /**
   * Specifies the YouTube Video height.
   */
  height?: DimensionValue

  /**
   * Specifies the YouTube Video width.
   */
  width?: DimensionValue

}
