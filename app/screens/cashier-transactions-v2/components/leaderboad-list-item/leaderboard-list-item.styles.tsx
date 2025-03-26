import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any) => StyleSheet.create({
  Container: {
    marginVertical: 8,
    marginHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.palette.greyE9E,
    backgroundColor: colors.palette.white,
    shadowColor: colors.shadowColor,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  LBItemContainer: {
    flex: 1,
    paddingTop: 17,
    paddingBottom: 13,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    justifyContent: 'space-between',
  },

  LBItemContainerPT: {
    paddingTop: 17
  },

  LBBlindsIcon: {
    width: 14,
    height: 14
  },

  Flex1: {
    flex: 1
  },

  RowCenter: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  JustifyRight: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 8
  },

  LBTitle: {
    textTransform: 'capitalize',
    marginLeft: 4,
    color: colors.palette.black212,
    fontSize: 12,
  },

  LBDate: {
    color: colors.palette.grey373,
    fontSize: 10,
    fontFamily: fonts.medium,
  },

  MarginTop: {
    marginTop: -7
  },

  StopWatchIconContainer: {
    backgroundColor: colors.palette.blue427,
    alignItems: 'center',
    justifyContent: 'center',
    height: 20,
    width: 20,
    borderRadius: 10,
    marginRight: 4
  },

  DottedLine: {
    color: colors.palette.greyD0,
    marginTop: -7,
    opacity: 0.5,
    marginHorizontal: 16,
  },
  GameTypeBadge: {
    minWidth: 64,
    borderRadius: 2,
    overflow: 'hidden',
    elevation: 1000,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 2,
    paddingHorizontal: 11
  } as ViewStyle,

  GameTypeBadgeSuperHoldem: {
    minWidth: 84,
  } as ViewStyle,

  GameTypeBadgeText: {
    textAlign: 'center',
    color: colors.palette.white,
    fontSize: 10,
    fontFamily: fonts.medium,
    textTransform: 'uppercase'
  } as TextStyle,

  GameBadgeMargin: {
    marginVertical: 14
  },

  MarginTopLeaderboard: {
    marginTop: -11
  },
  TimeContainer: {
    backgroundColor: colors.palette.greyF2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 16,
    borderRadius: 54,
    marginBottom: 16,
    paddingVertical: 8,
  },
  LBStaticText: {
    fontSize: 10,
    color: colors.palette.grey373,
  }
})
