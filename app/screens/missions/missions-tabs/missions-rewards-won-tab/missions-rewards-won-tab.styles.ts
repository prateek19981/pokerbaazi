import { StyleSheet } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any) => StyleSheet.create({
  Container: {
    marginHorizontal: 16,
    height: 107,
    borderWidth: 0.5,
    borderColor: colors.palette.red242,
    borderRadius: 12,
    paddingVertical: 7.5,
    overflow: 'hidden',
    marginBottom: 16
  },
  DateAndRefContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
    paddingHorizontal: 16,

  },
  Text: {
    color: colors.palette.greyA6A,
    fontSize: 12
  },
  TitleContainer: {
    marginVertical: 12,
    paddingHorizontal: 16,
  },
  Title: {
    color: colors.palette.greyF2,
    fontSize: 14,
    lineHeight: 21,
    letterSpacing: 0.28,
    fontFamily: fonts.medium
  },
  RewardContainer: {
    height: 32,
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  CashText: {
    color: colors.palette.orange,
    fontFamily: fonts.medium,
    fontSize: 12,
    letterSpacing: 0.18,
    textTransform: 'uppercase'
  },
  Amount: {
    fontFamily: fonts.bold,
    fontSize: 16,
    color: colors.palette.orange
  },
  ErrorDetail: {
    fontSize: 24,
    color: colors.palette.white,
    fontFamily: fonts.bold
  },
  ErrorContainer: {
    marginTop: 60
  }
})
