export interface SplashScreenProps {
  useNativeDriver?: boolean
  status?: string[]
  duration?: number
  title?: string,
  mount?: () => any
}
