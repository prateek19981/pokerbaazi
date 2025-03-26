import { fonts } from '@theme'
import { Device } from '@utils'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  PokerBreakContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    alignSelf: 'center',
    position: 'absolute',
    bottom: Device.verticalScale(60),
    width: Device.horizontalScale(320),
    borderRadius: 8,
    padding: 15,
    marginTop: 10,
    backgroundColor: colors.palette.orange100
  } as ViewStyle,

  FlexRow: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  PokerBreakTagline: {
    color: isDark ? colors.palette.white : colors.palette.black,
    fontFamily: fonts.semibold,
    fontSize: 14,
    marginLeft: 5
  } as TextStyle,

  PokerBreakTime: {
    color: isDark ? colors.palette.white : colors.palette.redF27,
    fontFamily: fonts.medium,
    fontSize: 14,
    marginRight: 10
  } as TextStyle
})
