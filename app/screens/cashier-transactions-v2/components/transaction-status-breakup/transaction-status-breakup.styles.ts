import { fonts } from '@theme'
import { StyleSheet, ViewStyle } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  ViewStatusInnerContainer: {
    // marginTop: 14,
    // paddingBottom: 2,
  } as ViewStyle,

  ItemContainer: {
    backgroundColor: colors.palette.grayF9,
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderBottomLeftRadius: 7,
    borderBottomRightRadius: 7
  }as ViewStyle,

  TourneyWinBg: {
    backgroundColor: colors.palette.greenED
  },

  RewardBg: {
    backgroundColor: colors.palette.yellowED
  },

  BoldText: {
    color: colors.palette.black80,
    fontFamily: fonts.medium
  },

  TourneyCongratsText: {
    color: colors.palette.green22,
    fontFamily: fonts.medium
  },

  StatusCircleContainer: {
    height: 10,
    width: 10,
    borderRadius: 5,
    borderColor: colors.palette.grey,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  StatusCircleContainerActive: {
    height: 10,
    width: 10,
    borderRadius: 5,
    borderColor: isDark ? colors.palette.whiteEA : colors.palette.blue04,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  StatusCircle: {
    backgroundColor: colors.palette.grey,
    height: 5,
    width: 5,
    borderRadius: 3
  } as ViewStyle,

  StatusCircleActive: {
    backgroundColor: isDark ? colors.palette.whiteEA : colors.palette.blue04,
    height: 6,
    width: 6,
    borderRadius: 3
  } as ViewStyle,

  DashedLineContainer: {
    width: 10,
    alignItems: 'center'
  } as ViewStyle,

  DashedLine: {
    height: 6,
    width: 1,
    backgroundColor: colors.palette.grey,
  } as ViewStyle,

  LabelTextContainer: {
    marginLeft: 8,
    justifyContent: 'flex-start',
    alignItems: 'flex-start'
  } as ViewStyle,

  LabelText: {
    fontSize: 14,
    color: colors.inverseBlackWhiteColor,
    top: -5
  } as ViewStyle,

  LabelTextActive: {
    fontSize: 14,
    color: isDark ? colors.palette.whiteEA : colors.palette.blue04,
    top: -5
  } as ViewStyle,

  SubLabelText: {
    fontSize: 12,
    color: colors.palette.grey373,
    // top: -5
  },

  InnerPadding: {
    paddingHorizontal: 15
  },
  TournamentWinningContainer: {
    backgroundColor: isDark ? colors.palette.black212 : colors.palette.whiteF8F,
    width: '100%',
    alignSelf: 'center',
    paddingVertical: 8,
    marginBottom: 12
  },
  WinningRowContainer: {
    width: '100%',
    // backgroundColor: colors.palette.red,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12
  },
  WinningRowTitle: {
    fontSize: 12,
    fontFamily: fonts.regular,
    flex: 1,
    color: isDark ? colors.palette.white : colors.palette.black212,
  },
  WinningRowValue: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.white : colors.palette.black212,
  },
  ProcessingRowContainer: {
    width: '100%',
    // backgroundColor: colors.palette.red,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16
  },
  NetAmountRowContainer: {
    width: '100%',
    // backgroundColor: colors.palette.red,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8
  },
  NetAmountRowTitle: {
    fontSize: 14,
    fontFamily: fonts.medium,
    flex: 1,
    color: isDark ? colors.palette.white : colors.palette.black212,
  },
  NetAmountRowValue: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.white : colors.palette.black212,
  },
  GreyLine: {
    width: '100%',
    height: 1,
    backgroundColor: isDark ? colors.palette.white1A : colors.palette.black0D
  },
})
