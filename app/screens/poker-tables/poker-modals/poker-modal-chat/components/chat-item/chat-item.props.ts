import { MESSAGE_TYPE } from '../../poker-modal-chat.props'

export interface ChatItemProps {
  avatarId: number
  username: string
  message: string
  messageType: MESSAGE_TYPE
  isSelf: boolean
  onReplyToMessage: FunctionType
  onLongPressOptionSelection: FunctionType
  replyMessage: string
  replyUsername: string
  path: string
  replyMessageType: string
  voiceDuration: number
  timestamp: number
  isSwipeable: boolean
  vibrate: FunctionType
}
