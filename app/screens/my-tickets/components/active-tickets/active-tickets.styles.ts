import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

import { colors, fonts } from '@theme'
import { Device } from '@utils'

const IMAGE_SIZE = 16

export const styles = StyleSheet.create({

  Container: {
    flex: 1,
    backgroundColor: colors.palette.white
  } as ViewStyle,

  ShimmerPlaceholder: {
    width: Device.screenWidth - 40,
    borderRadius: 16,
    marginVertical: 8
  } as ViewStyle,

  ShimmerPlaceholderContainer: {
    position: 'absolute',
    backgroundColor: colors.screenBackgroundColorHigh,
    paddingHorizontal: 20
  } as ViewStyle,

  Separator: {
    height: 14
  } as ViewStyle,

  List: {
    flexGrow: 1,
    paddingBottom: 60
  } as ViewStyle,

  ListContainer: {
    flex: 1,
    marginBottom: 10,
    paddingBottom: 60
  } as ViewStyle,

  SectionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginTop: 16
  } as ViewStyle,

  TourneyCardWrapper: {
    paddingHorizontal: 16
  } as ViewStyle,

  ExpireSoonIcon: {
    width: IMAGE_SIZE,
    height: IMAGE_SIZE
  } as ImageStyle,

  ExpireSoonText: {
    fontSize: 12,
    lineHeight: 16,
    fontFamily: fonts.medium,
    color: colors.palette.black00,
    paddingHorizontal: 16,
    paddingVertical: 8
  } as TextStyle,

  OtherTourneyIcon: {
    width: 12,
    height: 14
  } as ImageStyle,

  OtherTourneyText: {
    fontSize: 12,
    lineHeight: 16,
    fontFamily: fonts.medium,
    color: colors.palette.black00,
    paddingHorizontal: 16,
    paddingLeft: 4,
    paddingVertical: 8
  } as TextStyle,

  EmptyView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  NoResults: {
    fontSize: 14,
    fontFamily: fonts.regular,
    lineHeight: 16,
    color: colors.palette.grey5B5
  } as TextStyle,

  Search: {
    marginTop: 4
  } as ViewStyle

})