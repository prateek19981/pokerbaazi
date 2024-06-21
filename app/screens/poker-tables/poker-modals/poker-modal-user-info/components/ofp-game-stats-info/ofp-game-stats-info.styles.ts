import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@baazi-games/rn-utils-device'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  ParentContainer: {
    flex: 1,
  } as ViewStyle,

  Container: {
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: Device.insetBottom || 16,
    borderRadius: 16,
    backgroundColor: colors.modalContentBackgroundColorV2,
  } as ViewStyle,

  ContentContainer: {
    paddingBottom: 16,
  } as ViewStyle,

  HeaderContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    marginHorizontal: 16,
    marginBottom: 4,
    marginTop: 2,
  } as ViewStyle,

  StatsHeader: {
    textAlign: 'center',
    color: colors.modalHeaderTextColorV2,
    fontSize: 18,
    marginRight: 16,
    fontFamily: fonts.semibold
  } as TextStyle,

  InfoContainer: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderWidth: 2,
    borderColor: colors.palette.transparent,
    borderRadius: 16,
  } as ViewStyle,

  InfoContainerSeparator: {
    borderBottomWidth: 1,
    marginHorizontal: 20,
    borderBottomColor: colors.modalSeparatorColorV2
  } as ViewStyle,

  InfoHeader: {
    color: colors.modalHeaderTextColorV2,
    fontSize: 16,
    fontFamily: fonts.semibold
  } as TextStyle,

  InfoMessage: {
    color: colors.modalContentTextColorV2,
    fontSize: 14,
    fontFamily: fonts.medium,
    marginTop: 6,
  } as TextStyle,
})
