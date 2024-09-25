import { StyleSheet, ViewStyle } from 'react-native'

export const SHOTS_LOGO_HEIGHT = 22
export const SHOTS_LOGO_WIDTH = 88

export const styles = StyleSheet.create({
  Container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 12
  } as ViewStyle,

  FilterContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  ShotsLogo: {
    marginBottom: 4,
    height: SHOTS_LOGO_HEIGHT,
    width: SHOTS_LOGO_WIDTH
  }
})
