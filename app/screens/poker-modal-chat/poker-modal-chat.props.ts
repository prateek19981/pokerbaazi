export interface PokerModalChatProps {
  onModalHide: () => void,
  onSendPress: (msg: string) => Promise<void>
  chatHistory: any
}
