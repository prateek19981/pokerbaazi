import { StyleSheet } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  HowItWorksContainer: {
    marginBottom: 24,
  },

  HowItWorksHeading: {
    fontSize: 18,
    fontFamily: fonts.semibold,
    marginBottom: 8,
    marginLeft: 4,
    color: colors.inverseBlackWhiteColor,
  },

  HowItWorksSubHeading: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.greyCC : colors.palette.grey6C,
    marginBottom: 18,
    marginLeft: 4,
  },

  HowItWorksBonusBlock: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    width: '100%',
  },

  EarnMoreText: {
    color: isDark ? colors.palette.yellow0A : colors.palette.blue67,
    fontFamily: fonts.medium,
    fontSize: 12
  },

  HowItWorksBonusImage: {
    width: 72,
    height: 56,
    marginRight: 12
  },

  HowItWorksSubText: {
    fontSize: 12,
    color: isDark ? colors.palette.greyCC : colors.palette.grey6C,
  },

  HowItWorksEarningText: {
    fontSize: 12,
    color: isDark ? colors.palette.greyCC : colors.palette.grey6C,
    width: Device.screenWidth - 128,
    fontFamily: fonts.regular,
  },

  HowItWorksText: {
    fontSize: 14,
    fontFamily: fonts.medium,
    marginBottom: 2,
    color: colors.inverseBlackWhiteColor,
  },

  HintText: {
    fontSize: 10,
    color: isDark ? colors.palette.greyCC : colors.palette.grey6C,
    textAlign: 'right'
  },

  HowItWorksFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignSelf: 'center',
    width: 200,
  },

  HowItWorksButton: {
    borderWidth: 1,
    borderColor: isDark ? colors.palette.white : colors.palette.blue67,
    width: 96,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
  },

  HowItWorksButtonText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.white : colors.palette.blue67,
  },

})
