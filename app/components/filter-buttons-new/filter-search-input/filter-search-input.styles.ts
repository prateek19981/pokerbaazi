import { Insets, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  SearchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    height: 42,
    borderWidth: 1,
    borderRadius: 8,
    borderCurve: 'continuous',
    paddingRight: 7,
    borderColor: isDark ? colors.palette.blue1C : colors.palette.greyEDE,
    backgroundColor: isDark ? colors.palette.black00 : colors.palette.greyF5,
    width: Device.screenWidth - 32,
    marginHorizontal: 16,
    marginTop: 8,
    marginBottom: 6
  },

  IconContainer: {
    paddingLeft: 7,
    alignSelf: 'stretch',
    flexDirection: 'row',
    alignItems: 'center'
  },

  InputStyle: {
    fontSize: 13,
    fontFamily: fonts.regular,
    marginBottom: 1,
    lineHeight: 17,
    height: '100%',
    color: isDark ? colors.palette.whiteFF : colors.palette.gray39
  },

  PlaceholderText1: {
    fontSize: 25,
    position: 'absolute',
    top: 0,
    bottom: 0,
    textAlignVertical: 'center',
    color: colors.palette.white
  } as TextStyle,

  PlaceholderText2: {
    position: 'absolute',
    justifyContent: 'center',
    color: colors.palette.white
  } as TextStyle,

  InputContainer: {
    flex: 1,
    alignSelf: 'stretch',
    color: colors.inverseBlackWhiteColor
  } as ViewStyle,

  ClearSearchContainer: {
    borderLeftWidth: 2,
    borderLeftColor: isDark ? colors.palette.blue1C : colors.palette.greyEDE,
    paddingLeft: 8,
    paddingVertical: 4
  } as ViewStyle,

  ClearSearchContainerHitSlop: {
    top: 10,
    bottom: 10,
    left: 10,
    right: 10
  } as Insets,

  FilterOverlayIcon: {
    marginRight: 6
  },

  ClearSearchIcon: {

  }

})
