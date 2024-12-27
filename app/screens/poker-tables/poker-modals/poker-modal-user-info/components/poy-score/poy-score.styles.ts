import { colors, fonts } from '@theme'
import { StyleSheet, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  PoyLeaderboardContainer: {
    flexDirection: 'row',
    backgroundColor: colors.palette.black1A1,
    alignItems: 'center',
    borderRadius: 100,
    alignSelf: 'flex-start',
    marginTop: 7
  } as ViewStyle,

  PoySubContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8
  },
  Circle: {
    backgroundColor: colors.palette.grey08,
    borderRadius: 8,
    padding: 3,
    marginLeft: 4
  },
  PoyText: {
    fontSize: 10,
    lineHeight: 12,
    color: colors.palette.grey909,
    fontFamily: fonts.medium
  },
  PrimaryText: {
    fontSize: 10,
    lineHeight: 12,
    color: colors.palette.greyD3D,
  },
  SemiBold: {
    fontFamily: fonts.semibold
  },
  PoyFirstContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    backgroundColor: colors.palette.whiteT04,
    paddingVertical: 2,
    borderTopLeftRadius: 100,
    borderBottomLeftRadius: 100
  },
  ArrowIcon: {
    width: 12,
    height: 12
  },
  LastContainer: {
    borderLeftWidth: 0.5,
    borderColor: colors.palette.grey373,
    paddingRight: 8
  }
})
