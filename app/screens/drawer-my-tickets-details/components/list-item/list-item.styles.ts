import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '../../../../utils/device'
import { CustomImage } from '../../../../components/custom-image/custom-image'
import * as React from 'react'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    borderRadius: 8,
  } as ViewStyle,

  CardView: {
    flex: 1,
    marginHorizontal: 16,
    marginVertical: 6,
    paddingVertical: 4
  } as ViewStyle,

  ContentContainer: {
    flex: 1,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
  } as ViewStyle,

  TopContent: {
    flex: 1,
    marginRight: 15
  } as ViewStyle,

  ContentValue: {
    fontSize: 15,
    textAlign: 'left',
    fontFamily: fonts.medium,
    color: colors.palette.black933,
  } as TextStyle,

  MiddleContent: {
    flex: 1,
  } as ViewStyle,

  ExpireInValue: {
    fontSize: 16,
    textAlign: 'left',
    fontFamily: fonts.medium,
    color: colors.palette.black933,
  } as TextStyle,

  AnimationContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginHorizontal: 16
  } as ViewStyle,

  AnimatedDetailsBox: {
    height: 64,
    width: Device.horizontalScale(96),
    borderWidth: 0.5,
    borderRadius: 4,
    borderColor: colors.palette.greyCC,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  TicketText: {
    fontSize: 16,
    fontFamily: fonts.medium,
    lineHeight: 23,
  } as TextStyle,

  ContentText: {
    paddingTop: 1,
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.greyA9A,
    lineHeight: 15
  } as TextStyle,

  BuyInContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  BuyInIconMR: {
    marginRight: 5,
    height: 16,
    width: 16,
  } as ImageStyle
})
