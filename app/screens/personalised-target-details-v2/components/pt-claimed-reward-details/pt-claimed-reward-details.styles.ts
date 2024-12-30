import { fonts } from '@theme'
import { StyleSheet } from 'react-native'

export const makeStyles = (colors: any) => StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.white,
    flex: 1,
    paddingTop: 6
  },
  ClaimedRewardText: {
    marginHorizontal: 16,
    marginTop: 16,
    color: colors.palette.grey373,
    fontSize: 16,
    fontFamily: fonts.bold
  },
  ListContentContainer: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    paddingBottom: 114
  },
  UnlockRewardsTextContainer: {
    margin: 16,
    flexDirection: 'row',
    alignItems: 'center'
  },
  UnlockRewardsText: {
    fontFamily: fonts.bold,
    color: colors.palette.grey373,
    marginRight: 4
  },
  BottomCTAContainer: {
    position: 'absolute',
    bottom: 0,
    paddingHorizontal: 8,
    paddingTop: 16,
    paddingBottom: 50,
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: colors.palette.greyE9E,
    borderRadius: 0
  },
  RepeatButton: {
    flex: 1,
    backgroundColor: colors.palette.blue67,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 16,
    minHeight: 48
  },
  RepeatText: {
    color: colors.palette.white,
    fontSize: 16,
    fontFamily: fonts.medium
  },

  EmptyViewIcon: {
    height: 100,
    width: 150
  },

  EmptyViewContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    paddingBottom: 114
  },

  EmptyViewInfo: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.grey909,
    textAlign: 'center',
    paddingHorizontal: 20,
    marginTop: 8,
    justifyContent: 'center'
  },

  EmptyViewDetail: {
    fontSize: 14,
    lineHeight: 19,
    fontFamily: fonts.bold,
    color: colors.palette.black212,
    textAlign: 'center',
    paddingHorizontal: 20,
    marginTop: 20,
    justifyContent: 'center'
  },
})
