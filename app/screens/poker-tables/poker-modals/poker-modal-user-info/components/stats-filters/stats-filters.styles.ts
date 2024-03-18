import { StyleSheet, ViewStyle } from 'react-native'

export const SHOTS_LOGO_HEIGHT = 28

export const styles = StyleSheet.create({
  Container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingHorizontal: 16,
    paddingTop: 12,
  } as ViewStyle,

  ShotsLogo: {
    marginBottom: 4,
    height: SHOTS_LOGO_HEIGHT,
    width: SHOTS_LOGO_HEIGHT * 4.84,
  }
})
