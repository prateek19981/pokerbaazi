import * as Haptics from 'expo-haptics'

const impactAsync = (feedbackType: Haptics.ImpactFeedbackStyle) => {
  Haptics.impactAsync(feedbackType).then()
}

const notificationAsync = (feedbackType: Haptics.NotificationFeedbackType) => {
  Haptics.notificationAsync(feedbackType).then()
}

const stackChangeHaptic = () => {
  Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).then(() => {})
}

const openThemeHaptic = () => {
  Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).then(() => {})
}

export const AppHaptics = {
  impactAsync,
  notificationAsync,
  stackChangeHaptic,
  openThemeHaptic,
  ImpactFeedbackStyle: Haptics.ImpactFeedbackStyle,
  NotificationFeedbackType: Haptics.NotificationFeedbackType
}
