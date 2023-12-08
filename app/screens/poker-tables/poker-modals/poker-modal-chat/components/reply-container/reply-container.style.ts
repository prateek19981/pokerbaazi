import { StyleSheet, ViewStyle } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  ReplyContainer: {
    height: 48,
    backgroundColor: colors.palette.blue1C,
    flexDirection: 'row',
    paddingVertical: 8,
    paddingHorizontal: 4,
    display: 'flex',
    marginTop: 7,
    marginBottom: 5,
    borderRadius: 8,
  } as ViewStyle,

  ReplyInnerContainer: {
    borderLeftWidth: 1,
    borderLeftColor: colors.palette.blue09,
    paddingLeft: 10,
    width: '100%',
  } as ViewStyle,

  ReplyUserNameText: {
    fontSize: 10,
    marginBottom: 4,
    color: colors.palette.blue82,
    padding: 0,
  },

  GreyText: { color: colors.palette.greyCC },

  ReplyMessageText: {
    fontSize: 10,
    color: colors.palette.greyCC,
    padding: 0,
    width: '80%',
  },

  AudioMessage: {
    left: -8,
  },

  AudioNoteSmallImg: {
    width: 20,
    height: 20,
  },

})
