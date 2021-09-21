import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  HowItWorksContainer: {
    marginBottom: 24,
  },

  HowItWorksHeading: {
    fontSize: 18,
    fontFamily: fonts.semibold,
    marginBottom: 8,
    marginLeft: 4,
  },

  HowItWorksSubHeading: {
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.palette.grey6C,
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
    color: colors.palette.blue67,
    fontFamily: fonts.bold,
    fontSize: 12
  },

  HowItWorksBonusImage: {
    width: 72,
    height: 56,
    marginRight: 12
  },

  HowItWorksSubText: {
    fontSize: 12,
    color: colors.palette.grey6C,
  },

  HowItWorksEarningText: {
    fontSize: 12,
    color: colors.palette.grey6C,
    width: Device.screenWidth - 128,
  },

  HowItWorksText: {
    fontSize: 14,
    fontFamily: fonts.medium,
    marginBottom: 2
  },

  HintText: {
    fontSize: 10,
    color: colors.palette.grey6C,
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
    borderColor: colors.palette.blue67,
    width: 96,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
  },

  HowItWorksButtonText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.blue67,
  },

})
