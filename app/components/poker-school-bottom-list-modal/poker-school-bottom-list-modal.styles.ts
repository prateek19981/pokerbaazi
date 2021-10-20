import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors } from '@theme'

export const styles = StyleSheet.create({
  ModalStyle: {
    bottom: 0
  } as ViewStyle,

  Container: {
    justifyContent: 'flex-end',
  } as ViewStyle,

  PlaylistModal: {
    height: Device.isAndroid ? Device.screenHeight - Device.verticalScale(211) - 20 : Device.screenHeight - Device.verticalScale(211),
    backgroundColor: colors.palette.white,
    justifyContent: 'center',
  } as ViewStyle,

  Image: {
    height: 70,
    width: 70
  } as ImageStyle,

  ContentContainer: {
    marginHorizontal: 25,
  } as ViewStyle,

  ListItemSeparator: {
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.grey4E4,
  } as ViewStyle,

  QuizTile: {
    borderWidth: 0,
    paddingHorizontal: 2
  } as ViewStyle,

  LessonCard: {
    borderBottomWidth: 0
  } as ViewStyle
})
