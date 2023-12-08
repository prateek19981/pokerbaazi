import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  ReplyContainer: {
    height: 48,
    backgroundColor: colors.palette.blue1C,
    flexDirection: 'row',
    borderLeftWidth: 4,
    borderLeftColor: colors.palette.orange05,
    paddingHorizontal: 10,
    justifyContent: 'space-between',
    alignItems: 'center',
  } as ViewStyle,

  ReplyTextContainer: {
    width: '90%',
  } as ViewStyle,

  ReplyUserNameText: {
    fontSize: 12,
    color: colors.palette.orange05,
    padding: 0,
    fontFamily: fonts.semibold
  } as TextStyle,

  ReplyMessageText: {
    marginTop: 2,
    fontSize: 12,
    color: colors.palette.white,
  } as TextStyle,

  CloseButtonContainer: {
    borderWidth: 1.5,
    borderColor: colors.palette.blue5A,
    borderRadius: 20,
    padding: 4,
  } as ViewStyle,

  CloseButtonHitSlop: {
    top: 20,
    bottom: 30,
    left: 30,
    right: 20
  },
})
