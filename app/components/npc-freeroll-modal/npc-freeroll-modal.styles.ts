import { createStyleSheet } from '@theme'
import { ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = createStyleSheet((colors, isDark) => ({
  InfoModalContainer: {
    justifyContent: 'flex-end'
  } as ViewStyle,
  MainContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: isDark ? colors.palette.black00 : colors.palette.white,
    paddingTop: 11,
    paddingBottom: 34,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    overflow: 'hidden'
  },
  HeadingText: {
    fontSize: 24,
    lineHeight: 29,
    fontFamily: fonts.semibold,
    color: isDark ? colors.palette.white : colors.palette.black212,
    marginBottom: 4
  },
  SubHeadingText: {
    fontSize: 14,
    lineHeight: 17,
    color: isDark ? colors.palette.greyD3D : colors.palette.grey646,
    marginBottom: 21,
    textAlign: 'center'
  },
  Medals: {
    width: 146,
    height: 114
  },
  TournyContainer: {
    width: '100%'
  },
  TextContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16
  }
}))
