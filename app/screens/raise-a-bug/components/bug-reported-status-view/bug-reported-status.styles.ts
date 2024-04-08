import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  SuccessText: {
    fontSize: 16,
    fontFamily: fonts.bold,
    color: colors.palette.black212,
    letterSpacing: 0.24,
    lineHeight: 24,
  },
  SubmissionDate: {
    color: colors.palette.grey909,
    fontSize: 12
  },
  SuccessInfo: {
    color: colors.palette.grey646,
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 21
  },
  TableButton: {
    position: 'absolute',
    bottom: 60
  },
  SuccessViewContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
    paddingBottom: 100
  },
  SuccessContainer: { marginVertical: 16, alignItems: 'center', justifyContent: 'center' },
  FailureContainer: { marginBottom: 8, alignItems: 'center', justifyContent: 'center', marginTop: 16 }
})
