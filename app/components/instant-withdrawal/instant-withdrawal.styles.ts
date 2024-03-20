import { fonts } from '@theme'
import { StyleSheet } from 'react-native'

export const makeStyles = (colors: any) => StyleSheet.create({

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
    paddingLeft: 22,
    paddingRight: 8,
    paddingVertical: 4
  },

  LineThrough: {
    textDecorationLine: 'line-through'
  },

})
