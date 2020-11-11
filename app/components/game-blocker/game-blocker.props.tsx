export interface GameBlockerProps {
  type?: 'app'|'table'
  message?: string
  onPress?: () => void
  onLoaderShow?: () => void
  animationDuration?: number,
  onBack ?: () => void,
  onReconnect?: () => void,
}
