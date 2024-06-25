import { StyleSheet } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.grayF9,
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 8
  },
  TransactionUtrContainer: {
    paddingHorizontal: 16,
    paddingBottom: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  TransactionUtr: {
    paddingTop: 12,
    fontSize: 12,
    color: colors.palette.grey373,
    flex: 1
  },

  Flex1: {
    flex: 1
  },

  Utr: {
    color: colors.palette.greyFC,
    fontSize: 10,
    marginTop: 2,
    lineHeight: 15,
    paddingBottom: 8,
  },

  UtrTextContainer: {
    paddingHorizontal: 16,
    backgroundColor: colors.palette.greyF2,
    color: colors.palette.blue67,
    fontFamily: fonts.medium,
    paddingVertical: 8,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
  },

  CopyButtonContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  },

  CopiedText: {
    color: colors.palette.gre7A7,
    fontSize: 12
  },
  UtrText: {
    fontSize: 11,
    lineHeight: 18,
    color: colors.palette.grey373
  }
})
