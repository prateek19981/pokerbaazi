import { Device } from '@baazi-games/rn-utils-device'
import { createStyleSheet, fonts } from '@theme'
import { Insets, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = createStyleSheet((colors) => ({
  SearchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    height: 42,
    borderWidth: 1,
    borderRadius: 8,
    borderCurve: 'continuous',
    paddingRight: 7,
    borderColor: colors.palette.greyEDE,
    backgroundColor: colors.palette.greyF5,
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
    color: colors.palette.gray39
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
    borderLeftColor: colors.palette.greyEDE,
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

  ClearSearchIcon: {}
}))
