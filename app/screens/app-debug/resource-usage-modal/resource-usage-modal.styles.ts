import { StyleSheet, ViewStyle } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  Container: {
    position: 'absolute',
    backgroundColor: colors.palette.black28,
    flexDirection: 'row',
    marginTop: 100,
    left: 0,
    right: 0
  } as ViewStyle,

  StatContainer: {
    borderColor: colors.palette.white,
    borderWidth: 1,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  Text: {
    color: colors.palette.white,
    fontSize: 12
  } as ViewStyle

})
