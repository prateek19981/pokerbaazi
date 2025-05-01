import { Device } from '@baazi-games/rn-utils-device'
import { fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = (colors: any) => StyleSheet.create({
  InfoModalContainer: {
    justifyContent: 'flex-end'
  } as ViewStyle,

  InfoDetailsContainer: {
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    backgroundColor: colors.palette.white,
    borderColor: colors.palette.whiteO1,
    borderWidth: 1,
    paddingBottom: Device.insetBottom || 16
  } as ViewStyle,

  InfoHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    borderBottomColor: colors.palette.greyE9E,
    borderBottomWidth: 1,
    paddingBottom: 20,
    paddingTop: 22,
    paddingHorizontal: 16
  } as ViewStyle,

  InfoIcon: {
    height: 34,
    width: 40,
    marginRight: 16
  },

  IconContainer: {
    width: 70,
    height: 70,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8
  },

  PTArrowIcon: {
    height: 60,
    width: 60
  },

  HandCoinIcon: {
    height: 44,
    width: 44
  },

  CashMoneyIcon: {
    height: 54,
    width: 54
  },

  InfoTitle: {
    fontSize: 18,
    fontFamily: fonts.semibold,
    color: colors.palette.black212,
    marginLeft: 16
  } as TextStyle,

  HeaderIcon: {
    width: 40,
    height: 40
  },

  InfoSubTitle: {
    fontSize: 12,
    lineHeight: 16,
    fontFamily: fonts.medium,
    color: colors.palette.gre7A7
  } as TextStyle,

  InfoQuestionTitle: {
    fontSize: 12,
    lineHeight: 18,
    fontFamily: fonts.semibold,
    color: colors.palette.black212,
    paddingBottom: 4
  } as TextStyle,

  ButtonStyle: {
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    height: 48,
    backgroundColor: colors.palette.gold2E
  },

  CancelButtonStyle: {
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    height: 48,
    marginRight: 8,
    backgroundColor: colors.palette.white,
    flex: 1,
    borderWidth: 1,
    borderColor: colors.palette.greyE9E
  } as ViewStyle,

  ProceedButtonStyle: {
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    height: 48,
    marginLeft: 8,
    backgroundColor: colors.palette.gold2E,
    flex: 1
  } as ViewStyle,

  ButtonTextStyle: {
    color: colors.palette.white,
    fontSize: 16,
    fontFamily: fonts.medium
  },

  CancelButtonTextStyle: {
    color: colors.palette.black212,
    fontSize: 16,
    fontFamily: fonts.medium
  },

  InfoDetails: {
    marginVertical: 16,
    borderRadius: 8,
    backgroundColor: colors.palette.whiteF3,
    padding: 16
  } as ViewStyle,

  PaddingHorizontal: {
    paddingHorizontal: 16
  },

  InfoDetailsRow: {
    marginVertical: 5,
    flexDirection: 'row',
    alignItems: 'center'
  },

  InfoDetailsTitle: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: fonts.semibold,
    color: colors.palette.black212
  },

  HeaderBg: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 160,
    height: 80
  },

  RowCenter: {
    flexDirection: 'row',
    alignItems: 'center'
  },

  BoldStyle: {
    fontFamily: fonts.semibold,
    color: colors.palette.black212
  } as TextStyle
})
