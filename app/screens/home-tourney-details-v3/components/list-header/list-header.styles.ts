import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

const BORDER_RADIUS = 12
export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  ContainerShadow: {
    marginBottom: 12,
    marginHorizontal: 16,
    borderWidth: 1,
    borderColor: isDark ? colors.palette.black0E : colors.palette.greyE9E,
    borderRadius: BORDER_RADIUS
  } as ViewStyle,

  Container: {
    paddingHorizontal: 16,
    backgroundColor: colors.cardViewBackgroundColor,
    height: 70,
    flexDirection: 'row',
    alignContent: 'center',
    justifyContent: 'space-around'
  } as ViewStyle,

  ContentContainer: {
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  ContentInnerContainer: {
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  ContentInnerContainerLeft: {
    alignSelf: 'flex-start',
    alignItems: 'flex-start',
    justifyContent: 'center'
  } as ViewStyle,

  ContentInnerContainerRight: {
    alignSelf: 'flex-end',
    alignItems: 'flex-end',
    justifyContent: 'center'
  } as ViewStyle,

  TextIconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  LabelContainer: {
    flexDirection: 'row',
    marginTop: 4,
    alignItems: 'center'
  } as ViewStyle,

  ImageStyle: {
    height: 18,
    width: 18
  } as ImageStyle,

  Value: {
    fontSize: 14,
    color: colors.inverseBlackWhiteColor,
    fontFamily: fonts.semibold,
    marginLeft: 4
  } as TextStyle,

  Label: {
    fontSize: 12,
    color: isDark ? colors.cardViewSecondaryLabelColor : colors.palette.grey909,
    fontFamily: fonts.medium
  } as TextStyle,

  InfoIcon: {
    width: 10,
    height: 10,
    marginLeft: 4
  } as ImageStyle
})
