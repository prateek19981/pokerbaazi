import { StyleSheet, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  LockedUnlockedContainer: {
    flexDirection: 'row',
    marginHorizontal: 32,
    marginTop: 10,
    height: 45,
  },
  UnlockedContainer: {
    width: '50%',
    justifyContent: 'center',
    borderRightWidth: 1,
    borderColor: colors.palette.white,
    paddingRight: 14,
  },
  UnlockedText: {
    fontSize: 18,
    lineHeight: 21.6,
    fontFamily: fonts.medium,
    color: colors.palette.white,
  },
  UnlockedTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },
  UnlockedTitle: {
    fontSize: 14,
    lineHeight: 16.8,
    fontFamily: fonts.regular,
    color: colors.palette.greyA6A,
  },
  InfoIconImage: {
    width: 12,
    height: 12,
    marginLeft: 2,
  },
  TotalEligibleContainer: {
    width: '50%',
    justifyContent: 'center',
    paddingLeft: 14,
  },
  ProgressViewContainer: {
    marginHorizontal: 32,
    marginTop: 18,
  },
  ProgressTitleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  ProgressTitle: {
    color: colors.palette.greyA6A,
    fontSize: 12,
    lineHeight: 16,
  },
  ProgressBar: {
    backgroundColor: colors.palette.green44A,
  },
  DropDownContainer: {
    borderRadius: 8,
    backgroundColor: colors.palette.white,
    shadowColor: colors.palette.shadowColor,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 4.5,
    zIndex: 3,
  } as ViewStyle,

  PopoverContent: {
    fontSize: 10,
    lineHeight: 12,
    fontFamily: fonts.regular,
  },
})
