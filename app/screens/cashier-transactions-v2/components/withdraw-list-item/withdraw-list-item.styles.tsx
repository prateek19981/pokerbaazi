import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any) => StyleSheet.create({

  WithdrawFeeRefundContainer: {
    backgroundColor: colors.palette.greenED,
    marginHorizontal: 16,
    borderRadius: 54,
    marginBottom: 16,
  },
  WithdrawRefundText: {
    color: colors.palette.grey373,
    fontSize: 11,
    paddingHorizontal: 24,
    paddingVertical: 8,
    textAlign: 'center',
    flex: 1,
  },
  InstantWithdrawMessageContainer: {
    backgroundColor: colors.palette.orange248,
    marginHorizontal: 16,
    borderRadius: 54,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  FailedTextContainer: {
    backgroundColor: colors.palette.pink252,
    borderRadius: 54,
    marginHorizontal: 16,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'

  },
  FailedText: {
    color: colors.palette.grey373,
    fontSize: 11,
    paddingHorizontal: 32,
    textAlign: 'center',
    paddingVertical: 8,
    flex: 1
  },

  InstantWithdrawTagContainer: {
    position: 'absolute',
    top: -2,
    right: 0,
    zIndex: 2
  },

  InstantWithdrawBackground: {
    flexDirection: 'row',
    alignItems: 'center',
    right: -9,
  },
  InstantWithdrawText: {
    fontSize: 10,
    color: colors.palette.black141,
    fontFamily: fonts.medium,
    paddingLeft: 30,
    paddingRight: 18,
    paddingVertical: 5,
    top: -1,
  },

  LineThrough: {
    textDecorationLine: 'line-through'
  },
  WithdrawRevertedGap: {
    marginTop: -11
  },
  InstantWithdrawTimerMessageContainer : {
    backgroundColor: colors.palette.orange248,
    paddingHorizontal: 16,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: "space-between"
  }
})
