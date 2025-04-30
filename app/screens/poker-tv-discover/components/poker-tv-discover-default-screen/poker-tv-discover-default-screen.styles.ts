import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const WIDTH_SCALE = Device.windowWidth / 360

export const styles = StyleSheet.create({
  ScrollContainer: {
    flex: 1
  } as ViewStyle,

  ScrollContentContainer: {
    paddingHorizontal: 16,
    paddingTop: 24
  } as ViewStyle,

  IconStyle: {
    padding: 3,
    backgroundColor: colors.palette.white008,
    borderRadius: 8,
    margin: 8
  } as ViewStyle,

  TagIconStyle: {
    backgroundColor: colors.palette.white008,
    borderRadius: 8,
    marginLeft: 4,
    marginVertical: 4
  } as ViewStyle,

  IconImage: {
    width: 24 * WIDTH_SCALE,
    height: 24 * WIDTH_SCALE
  } as ImageStyle,

  PopularSearchButton: {
    borderRadius: 8,
    backgroundColor: colors.palette.white008,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  TagSection: {
    gap: 8,
    marginBottom: 24,
    flexDirection: 'row',
    flexWrap: 'wrap'
  } as ViewStyle,

  TitleContainer: {
    marginBottom: 16
  } as ViewStyle,

  SectionTitle: {
    fontSize: 16,
    fontFamily: fonts.semibold,
    color: colors.palette.white
  } as TextStyle,

  TagsTextContainer: {
    margin: 8
  } as ViewStyle,

  ButtonTextStyle: {
    fontSize: 12,
    color: colors.palette.greyE9E,
    fontFamily: fonts.medium,
    textAlign: 'left',
    lineHeight: 16
  } as TextStyle
})
