import { TextStyle, ViewStyle } from 'react-native'
import { createStyleSheet, fonts } from '@theme'

export const makeStyles = createStyleSheet((colors) => ({
  TdsBonusWrapper: {
    alignSelf: 'flex-start',
    justifyContent: 'center',
    overflow: 'visible'
  } as ViewStyle,
  TdsBonusContainer: {
    borderColor: colors.palette.yellow9E9,
    borderWidth: 0.4,
    borderRadius: 4,
    paddingHorizontal: 10,
    paddingVertical: 2,
    alignSelf: 'flex-start',
    justifyContent: 'center'
  } as ViewStyle,
  TdsBonusText: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.palette.grey373,
    lineHeight: 18
  } as TextStyle,
  JustifyCenter: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 15
  } as ViewStyle,
  Lottie1: {
    width: 80,
    height: 80,
    position: 'absolute',
    transform: [{ rotate: '90deg' }],
    zIndex: -4,
    right: -60
  },
  Lottie2: {
    width: 80,
    height: 80,
    position: 'absolute',
    transform: [{ rotate: '270deg' }],
    zIndex: -4,
    left: -60
  }
}))
