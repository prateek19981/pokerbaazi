import { StyleSheet, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

const TAB_WIDTH = Device.screenWidth / 2
const TAB_INDICATOR_WIDTH = 80
const TAB_INDICATOR_MARGIN = (TAB_WIDTH - TAB_INDICATOR_WIDTH) / 2

export const styles = StyleSheet.create({

  IndicatorStyle: {
    backgroundColor: colors.palette.blue04,
    width: TAB_INDICATOR_WIDTH,
    marginHorizontal: TAB_INDICATOR_MARGIN,
  },

  TabBarContentContainerStyle: {
    width: TAB_WIDTH,
  } as ViewStyle,

  LabelStyle: {
    fontSize: 12,
    fontFamily: fonts.regular,
    justifyContent: 'center',
    alignItems: 'center',
    width: TAB_WIDTH,
  },

  Flex: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorLow,
  },
  HeaderContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    backgroundColor: 'black',
  },
  ContentContainer: {
    height: 40,
    flexDirection: 'row',
    backgroundColor: 'black',
    zIndex: 1
  },
  TabContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'black'
  },
  TabTitle: {
    fontSize: 14,
    lineHeight: 16.8,
  },
  ActiveTabIndicator: {
    height: 2,
    backgroundColor: 'white',
    width: 82,
    bottom: 0,
    position: 'absolute',
  }
})
