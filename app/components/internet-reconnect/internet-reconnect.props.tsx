export interface LobbyReconnectingLoaderProps {
  type?: 'app'|'table'
  message?: string
  onPress?: () => void
  animationDuration?: number,
  visible: boolean
}
