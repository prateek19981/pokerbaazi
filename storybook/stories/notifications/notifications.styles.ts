import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  NotificationContainer: {
    marginTop: 20,
  },
  Container: {
    display: 'flex',
    flexDirection: 'row',
    backgroundColor: colors.palette.black25,
    padding: 9,
    marginHorizontal: 9,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center'
  },
  Title: {
    fontFamily: fonts.semibold,
    fontSize: 14,
    color: colors.palette.white,
  },
  Message: {
    fontFamily: fonts.regular,
    fontSize: 11,
    color: colors.palette.greyDC,
  },
  DangerImage: {
    height: 40,
    width: 40,
    marginRight: 8,
  },
  WithImageView: {
    width: '85%'
  },

  NotificationButtons: {
    // flexDirection: 'row'
  } as ViewStyle,

  NotificationButton: {
    backgroundColor: colors.palette.green04,
    width: 220,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderRadius: 12,
    marginVertical: 10,
  } as ViewStyle,

  NotificationText: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
  } as TextStyle,

  Input: {
    backgroundColor: colors.palette.greyDC,
    marginVertical: 10,
  } as TextStyle,
})
