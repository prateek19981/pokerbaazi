export interface GameBlockerProps {
  type?: 'app'|'table'
  message?: string
  onPress?: () => void
  onLoaderShow?: () => void
  animationDuration?: number,
  onGoBack?: () => void,
  onReconnect?: () => void,
}
