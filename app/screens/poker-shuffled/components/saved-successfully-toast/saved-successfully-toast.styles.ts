import { colors, fonts } from '@theme'
import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    backgroundColor: colors.palette.black2F3,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16
  },
  IconContainer: {
    height: 48,
    width: 48,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    overflow: 'hidden'
  },
  BackgroundOverlay: {
    backgroundColor: colors.palette.blueF7,
    opacity: 0.15,
    height: 48,
    width: 48,
    position: 'absolute'
  },
  TextContainer: {
    marginHorizontal: 12,
    justifyContent: 'space-evenly',
    alignSelf: 'stretch',
    flex: 1
  },
  TitleText: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.palette.greyE9E
  },
  SubtitleText: {
    fontSize: 10,
    fontFamily: fonts.medium,
    color: colors.palette.greyA6A
  },
  MoreButton: {
    padding: 8,
    paddingRight: 6,
    paddingLeft: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: colors.palette.whiteF29
  }
})
