import { fonts } from '@theme'
import { StyleSheet } from 'react-native'

export const makeStyles = (colors: any) => StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.white,
    flex: 1
  },
  ListContentContainer: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    paddingBottom: 114
  },
  UnlockRewardsTextContainer: {
    marginVertical: 8,
    flexDirection: 'row',
    alignItems: 'center'
  },
  UnlockRewardsText: {
    fontFamily: fonts.bold,
    color: colors.palette.grey373,
    marginRight: 4
  },
  UnlockRewardsIcon: {
    width: 15,
    height: 15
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
})
