export default interface IntroScreen {
  onFinished?: () => void
  setSplashScreenStatus?: () => void
  shouldPlayIntroVideo?: boolean
}
