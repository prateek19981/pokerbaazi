import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    paddingHorizontal: 24,
    paddingVertical: 32,
    alignItems: 'center',
    marginHorizontal: 16,
    marginVertical: 32,
    borderRadius: 16,
    backgroundColor: colors.palette.white,
  } as ViewStyle,

  CloseButton: {
    position: 'absolute',
    alignSelf: 'flex-end',
    top: 20,
    right: 20,
  } as ViewStyle,

  IconSubText: {
    fontSize: 12,
    lineHeight: 24,
    marginTop: 10,
  } as TextStyle,

  BadgeName: {
    textAlign: 'center',
    fontSize: 24,
    lineHeight: 28.8,
    marginTop: 24,
  } as TextStyle,

  RewardMessage: {
    marginTop: 12,
    textAlign: 'center',
    fontSize: 16,
    lineHeight: 19.2,
    paddingHorizontal: 15,
  } as TextStyle,

  CourseInfoContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: colors.palette.blueF0,
    paddingVertical: 16,
    marginTop: 16,
    borderRadius: 4,
  } as ViewStyle,

  AI: {
    alignItems: 'center',
  },

  RewardWith: {
    marginTop: 19,
    textAlign: 'center',
  } as TextStyle,

  RewardBlock: {
    alignItems: 'center',
    flexDirection: 'row',
    marginTop: 19,
    justifyContent: 'space-around',
  } as ViewStyle,

  RewardText: {
    fontSize: 14,
    lineHeight: 16.8,
    flex: 1,
    marginLeft: 8,
  } as TextStyle,

  Note: {
    color: colors.palette.grey6B,
    marginTop: 19,
    paddingHorizontal: 9,
    paddingVertical: 6,
    fontSize: 12,
    lineHeight: 14.4,
    backgroundColor: colors.palette.greyF5,
  } as TextStyle,

  ShareButtonWrapper: {
    alignItems: 'center',
    backgroundColor: colors.palette.green22,
    width: '100%',
    marginTop: 16,
    borderRadius: 4,
  } as ViewStyle,

  ShareButtonText: {
    paddingVertical: 10,
    fontSize: 16,
    lineHeight: 20,
    letterSpacing: 0.5,
    color: colors.palette.white,
  } as TextStyle,

  Continue: {
    marginTop: 24,
    fontSize: 16,
    lineHeight: 20,
    letterSpacing: 0.5,
    color: colors.palette.blue04,
  } as TextStyle,

})
