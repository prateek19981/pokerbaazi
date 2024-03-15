import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  LinksGroupContainer: {
    flexDirection: 'row',
    width: '100%',
    overflow: 'hidden',
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
  },

  LinkContainer: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: colors.palette.blueF4,
  },

  LinkButtonContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 8,
    backgroundColor: colors.palette.blueF4,
  },

  LinkText: {
    fontFamily: fonts.semibold,
    fontSize: 14,
    lineHeight: 17,
    color: colors.palette.blue04,
  },

  VerticalSeprator: {
    width: 1,
    marginVertical: 7,
    backgroundColor: colors.palette.greyDD,
  },
})
