import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  JourneySectionAmount: {
    fontFamily: fonts.medium,
    fontSize: 16,
    marginLeft: 4,
  },

  Row: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  MoneyImage: {
    width: 16,
    height: 16,
  },

  BonusEarnedHeaderText: {
    color: colors.palette.gray8C,
    fontSize: 10,
    fontFamily: fonts.regular,
    marginBottom: 5,
  },

  BonusEarnedSection: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    height: 72,
    marginBottom: 24,
    paddingVertical: 5,
  },

  BonusEarnedBlock: {
    alignItems: 'center',
  },

  BonusEarnedText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.gray8C,
  },

  BonusEarnedLink: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.blue67,
    textDecorationLine: 'underline',
    textDecorationColor: colors.palette.blue67,
    marginTop: 3,
  },

  ML2: {
    marginLeft: 2,
  },
})
