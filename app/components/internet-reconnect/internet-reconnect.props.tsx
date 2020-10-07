export interface LobbyReconnectingLoaderProps {
  type?: 'app'|'table'
  message?: string
  onPress?: () => void
  onLoaderShow?: () => void
  animationDuration?: number,
  visible: boolean
}
