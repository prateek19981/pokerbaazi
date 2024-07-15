import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any) => StyleSheet.create({

  WithdrawFeeRefundContainer: {
    backgroundColor: colors.palette.greenED,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderBottomLeftRadius: 7,
    borderBottomRightRadius: 7
  },
  WithdrawRefundText: {
    color: colors.palette.grey373,
    fontSize: 12,
    flex: 1
  },
  InstantWithdrawMessageContainer: {
    backgroundColor: colors.palette.orange248,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderBottomLeftRadius: 7,
    borderBottomRightRadius: 7,
    flexDirection: 'row',
    alignItems: 'center'
  },
  FailedTextContainer: {
    backgroundColor: colors.palette.pink252,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  FailedText: {
    color: colors.palette.grey373,
    fontSize: 12,
    lineHeight: 18,
    flex: 1
  },

  InstantWithdrawTagContainer: {
    position: 'absolute',
    top: 0,
    right: 0,
    overflow: 'hidden',
  },

  InstantWithdrawBackground: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  InstantWithdrawText: {
    fontSize: 10,
    color: colors.palette.black141,
    fontFamily: fonts.medium,
    paddingLeft: 26,
    paddingRight: 8,
    paddingVertical: 4
  },

  LineThrough: {
    textDecorationLine: 'line-through'
  },
  WithdrawRevertedGap: {
    marginTop: -11
  }
})
