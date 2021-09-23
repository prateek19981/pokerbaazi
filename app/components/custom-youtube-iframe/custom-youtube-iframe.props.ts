import { YoutubeIframeProps } from 'react-native-youtube-iframe'

export interface CustomYoutubeIframeProps extends YoutubeIframeProps {}

export interface CustomYoutubeIframeRef {
  captureDuration?: () => void;
}
