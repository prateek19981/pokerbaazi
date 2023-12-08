import { ReplyBoxData } from '../../poker-modal-chat.props'

export interface ReplyOuterContainerProps {
  initialData: ReplyBoxData
}

export interface ReplyOuterContainerRef {
  showReplyBox: (data: ReplyBoxData) => void
  closeReplyBox: () => void
  getReplyBoxData: () => ReplyBoxData
}
