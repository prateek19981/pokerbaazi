import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    marginBottom: 4,
    backgroundColor: colors.palette.white
  },
  KeyboardAvoidingViewContainer: {
    flex: 1
  },
  SubmitContainer: {
    height: 114,
    borderWidth: 1,
    borderColor: colors.palette.greyE9E,
    paddingHorizontal: 16,
    shadowColor: colors.palette.black10,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 10
  },
  SubmitButton: {
    marginTop: 16,
    backgroundColor: colors.palette.blue04,
    paddingHorizontal: 34,
    paddingVertical: 12,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8
  },
  SubmitButtonDisabled: {
    backgroundColor: colors.palette.greyA6A
  },
  SubmitText: {
    fontSize: 16,
    fontFamily: fonts.medium,
    lineHeight: 24,
    color: colors.palette.white,
  },
})
