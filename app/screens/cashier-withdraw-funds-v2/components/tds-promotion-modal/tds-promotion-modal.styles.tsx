import { createStyleSheet, fonts } from '@theme'
import { TextStyle, ViewStyle } from 'react-native'

export const makeStyles = createStyleSheet((colors) => ({
  ModalContainer: {
    justifyContent: 'flex-end'
  },

  TDSPromotionContainer: {
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    backgroundColor: colors.palette.white,
    borderColor: colors.palette.whiteO1,
    borderWidth: 1,
    gap: 40
  } as ViewStyle,

  TDSPromotionTopContainer: {
    paddingHorizontal: 24
  } as ViewStyle,
  TDSPromotionBottomContainer: {
    paddingHorizontal: 16,
    paddingBottom: 34
  } as ViewStyle,
  TDSPromotionHeadingContainer: {
    paddingTop: 24,
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center'
  } as ViewStyle,
  TDSPromotionMiddleContainer: {
    gap: 20,
    padding: 16,
    borderRadius: 15,
    marginTop: 19,
    backgroundColor: colors.palette.blueF4
  } as ViewStyle,
  TDSIcon: {
    width: 56,
    height: 56
  },
  TDSHeadingText: {
    color: colors.palette.grey373,
    fontFamily: fonts.bold,
    fontSize: 16,
    lineHeight: 24,
    flexShrink: 1,
    flexWrap: 'wrap'
  } as TextStyle,
  TDSAmount: {
    flexDirection: 'row',
    gap: 16,
    justifyContent: 'flex-start',
    alignItems: 'center'
  } as ViewStyle,
  TDSSubIcon: {
    width: 32,
    height: 32
  },
  TDSSubText: {
    color: colors.palette.grey373,
    fontFamily: fonts.medium,
    fontSize: 14,
    lineHeight: 21,
    flexShrink: 1,
    flexWrap: 'wrap'
  } as TextStyle,
  TDSUnderstoodButton: {
    paddingHorizontal: 44,
    paddingVertical: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8
  },
  ButtonTextStyle: {
    color: colors.palette.white,
    fontSize: 16,
    fontFamily: fonts.medium
  } as TextStyle,
  Separator2: {
    height: 0.8,
    width: '100%'
  } as ViewStyle
}))
