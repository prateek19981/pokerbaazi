import { makeTopTabBarScreenOptions, TAB_BAR_DEFAULT_HEIGHT } from '@navigation'
import { Device } from '@utils'

export const handHistoryTabOptions = (colors, isDark) =>
  makeTopTabBarScreenOptions(colors, isDark, true, 3, TAB_BAR_DEFAULT_HEIGHT, {
    tabBarIndicatorStyle: {
      backgroundColor: colors.palette.blue67,
      height: 2,
      borderTopStartRadius: 6,
      borderTopEndRadius: 6,
      width: Device.screenWidth / 3 - 10,
      marginLeft: 4
    }
  })
