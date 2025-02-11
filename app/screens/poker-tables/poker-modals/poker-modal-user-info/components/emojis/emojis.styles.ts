import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { POPUP_WIDTH, USER_INFO_EMOJI_CONTAINER_HEIGHT } from '../../../constants'
import { Device } from '@utils'

export const NO_OF_EMOJIS_PER_ROW = 4
const EMOJI_CONTAINER_PADDING_HORIZONTAL = 8
export const EMOJI_WIDTH_HEIGHT = (
  (
    POPUP_WIDTH - (EMOJI_CONTAINER_PADDING_HORIZONTAL * 2)
  ) / NO_OF_EMOJIS_PER_ROW
) - 10

export const styles = StyleSheet.create({

  LottieContainer: {
    backgroundColor: colors.sideDrawerBackgroundColorV2,
    height: USER_INFO_EMOJI_CONTAINER_HEIGHT
  } as ViewStyle,

  LottieHeaderContainer: {
    flexDirection: 'row',
    width: '100%',
    height: 50,
    paddingHorizontal: 12
  } as ViewStyle,

  LottieHeaderButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 8,
    marginHorizontal: 4,
    backgroundColor: colors.sideDrawerContentBackgroundColorV2,
    borderRadius: 8
  } as ViewStyle,

  SelectedLottieHeaderIconContainer: {
    borderWidth: 1,
    borderColor: colors.palette.blueF7
  } as ViewStyle,

  LottieHeaderIcon: {
    height: '100%',
    width: '100%'
  } as ImageStyle,

  EmojiAicIcon: {
    position: 'absolute',
    top: 0,
    right: 0,
    height: 20,
    width: 20
  } as ImageStyle,

  EmojiNewIcon: {
    height: Device.horizontalScale(30),
    width: Device.horizontalScale(30),
    position: 'absolute',
    right: 0,
    top: 0
  } as ImageStyle,

  LottieIcon: {
    height: EMOJI_WIDTH_HEIGHT,
    width: EMOJI_WIDTH_HEIGHT
  } as ImageStyle,

  DisabledLottieIcon: {
    opacity: 0.3
  } as ImageStyle,

  EmojiContainer: {
    alignItems: 'center',
    width: '25%'
  },

  EmojiColumnContainer: {
    paddingHorizontal: EMOJI_CONTAINER_PADDING_HORIZONTAL
  },

  EmptyEmojiContainer: {
    position: 'absolute',
    flex: 1,
    top: 44,
    alignItems: 'center',
    justifyContent: 'center',
    alignContent: 'center',
    padding: 10
  } as ViewStyle,

  EmojiListEmptyTextContainer: {
    position: 'absolute',
    zIndex: 9,
    elevation: 9
  } as ViewStyle,

  ComingSoon: {
    color: colors.palette.white75,
    fontFamily: fonts.regular,
    fontSize: 18
  } as TextStyle
})
