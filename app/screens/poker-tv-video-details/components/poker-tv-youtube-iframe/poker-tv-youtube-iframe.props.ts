import { PLAYER_STATES, YoutubeIframeProps } from 'react-native-youtube-iframe'

export interface PokerTvYoutubeIframeProps extends YoutubeIframeProps {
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
  onErrorCustom?: (event: string) => void

  /**
   * Specifies the YouTube Video progress of the video to be played.
   */
  // videoProgress?: number

  /**
   * video static data to post
   */
  videoStaticData: {
    section?: 'learn' | 'poker_tv'
    videoId?: number
    seriesId?: number
    subSeriesId?: number
    videoDurationWatched?: number
    finishedVideo?: boolean
    subseriesName?: string
    seriesName?: string
    videoName?: string
    videoUrl?: string
  }

  /**
   * data needed for GA/CT
   */
  eventData?: {
    videoUrl: string
    sectionTitle: string
    subseriesName: string
  }

  /**
   * should track the user activity for continue watching and clever tap events.
   */
  trackEventsAndUserActivity: boolean
}

export interface PokerTvYoutubeIframeRef {
  seekTo: (n: number, allowSeekAhead: boolean) => void
}