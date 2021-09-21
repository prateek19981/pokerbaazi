import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  RowCentered: {
    flexDirection: 'row',
    alignItems: 'center'
  },

  BlockedUserContainer: {
    flex: 1,
    backgroundColor: colors.palette.white
  },

  BlockedUserBlock: {
    backgroundColor: colors.palette.blue2SK,
    height: 150,
    margin: 10,
    borderRadius: 2,
    alignItems: 'center'
  },

  BlockedUserHeading: {
    fontSize: 14,
    fontFamily: fonts.semibold,
    marginVertical: 20,
    letterSpacing: 2
  },

  BlockedUserSupportText: {
    fontSize: 14,
    fontFamily: fonts.medium,
  },

  BlockedUserEmailText: {
    fontSize: 14,
    color: colors.palette.blue6F3,
    textDecorationLine: 'underline',
    textDecorationColor: colors.palette.blue6F3,
    marginTop: 10
  }

})
