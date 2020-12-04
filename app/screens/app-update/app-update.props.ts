export default interface IntroScreen {
  onFinished?: () => void
  onSplashed?: () => void
  shouldPlayIntroVideo?: boolean
}
