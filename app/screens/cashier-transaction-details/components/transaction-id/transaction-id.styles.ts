import { StyleSheet } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.grayF9,
    paddingHorizontal: 16,
    marginHorizontal: 16,
    marginVertical: 16,
    borderRadius: 8
  },
  TransactionIdContainer: {
    paddingTop: 12,
    paddingBottom: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },

  TransactionId: {
    fontSize: 12,
    color: colors.palette.grey373,
    flex: 1
  },

  Flex1: {
    flex: 1
  },

  ReferenceNumber: {
    color: colors.palette.greyFC,
    fontSize: 10,
    marginTop: 2
  },

  DottedLine: {
    color: colors.palette.greyD0,
    fontSize: 20,
    opacity: 0.5
  },

  ReportIssueButton: {
    alignSelf: 'center',
    marginBottom: 16,
    marginTop: 6
  },

  ReportIssueText: {
    color: colors.palette.blue67,
    fontFamily: fonts.medium,
  },

  CopyButtonContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  },

  CopiedText: {
    color: colors.palette.gre7A7,
    fontSize: 12
  }
})
