import { ViewStyle } from 'react-native'

export interface PokerSchoolFeedsCardProps {
  action?: () => void,
  thumbnailSource?: any,
  broadcastDate?: string,
  broadcastTime?: string,
  title?: string,
  tag?: string,
  isActive?: boolean,
  time?: string,
  isDisable?: boolean
  tags?: Array<string>,
  language?: string,
  videoURL?: string,
  streamId?: string,
  setShowModal?: (state) => void
  containerStyle: ViewStyle
}
