export interface PokerModalChatProps {
  onHide: () => void,
  onSendPress: (msg: string) => Promise<void>
  chatHistory: any
  renderContent: boolean
}
