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
    paddingTop: 17,
    paddingBottom: 13,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    justifyContent: 'space-between'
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
    flex: 1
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
    marginRight: 8
  },

  LBDate: {
    color: colors.palette.grey909,
    fontSize: 10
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
    opacity: 0.5
  },
  GameTypeBadge: {
    minWidth: 64,
    height: 20,
    position: 'absolute',
    top: -10,
    left: 14,
    borderRadius: 2,
    overflow: 'hidden',
    elevation: 1000,
    paddingVertical: 2,
    paddingHorizontal: 11,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  GameTypeBadgeSuperHoldem: {
    minWidth: 84,
  } as ViewStyle,

  GameTypeBadgeText: {
    lineHeight: 15,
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
})
