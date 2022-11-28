export interface ChatItemProps {
  avatarId: number
  username: string
  message: string
  isSelf: boolean
  onReplyToMessage: (username, message, msgType) => void
  onLongPress: (username, message, msgType) => void
  replyMessage: string
  replyUsername: string
  path: string
  replyMessageType: string
  voiceDuration: number
  currentAudio: string
  setAudio: (path) => void
}
