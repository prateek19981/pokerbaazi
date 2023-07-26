export interface CustomYoutubeIframeProps {
  /**
   * Specifies the YouTube Video ID of the video to be played.
   */
  videoId: string;

  /**
   * Specifies video title.
   */
  title?: string;

  /**
   * Flag to tell the player to play or pause the video.
   */
  play?: boolean;

  /**
   * callback for when the player's state changes.
   */
  onChangeState?: (event: string) => void;

  /**
   * callback for capturing video elapsed duration
   */
  onVideoProgress?: ({ currentVideoProgress, eventElapsedSec, videoDurationPercentage }) => void;

  /**
   * callback for when the player's state changes.
   */
  onChangeStateCustom?: (event: string) => void;

  /**
   * callback for when the player encountered error.
   */
  onErrorCustom?: (event: string) => void;

  /**
   * Specifies the YouTube Video progress of the video to be played.
   */
  videoProgress?: number,

}
