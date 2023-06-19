import { StyleSheet, TextStyle, ViewStyle } from "react-native"
import { Device } from '@utils'
import { BlockCardSize } from '../block-open-cards/block-card'
import { styles as cardStyles } from '../block-open-cards/block-card.styles'
import { colors, fonts } from "@theme"
import { CustomImageStyle } from "@components"

export const styles = StyleSheet.create({
  Container: {
    flexDirection: 'row',
    position: 'absolute',
    bottom: Device.tableHeight / 2 + cardStyles[BlockCardSize.Larger].height + 14,
    zIndex: 5,
  } as ViewStyle,
  LottieContainer: {
    position: 'absolute',
    top: 60 * Device.tableScale,
    left: 5,
    alignItems: 'center',
    justifyContent: 'center',
    width: cardStyles[BlockCardSize.Larger].width,
    height: cardStyles[BlockCardSize.Larger].height,
  } as ViewStyle,
  TapLottie: {
    width: 60,
    height: 60,
    transform: [{ rotate: '3deg' }]
  },
  TapText: {
    color: colors.palette.white,
    fontSize: 11,
    fontFamily: fonts.semibold,
    textAlign: 'center',
    width: 70,
    top: -10,
  } as TextStyle,
  CardContainer: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    marginHorizontal: Device.tableScale,
  } as ViewStyle,
  Card: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    zIndex: -1,
  } as CustomImageStyle,
  CardBack: {
    width: '200%',
    height: '150%',
    backgroundColor: colors.palette.purple26F,
    position: 'absolute',
  } as ViewStyle,
  Rabbit: {
    position: 'absolute',
  } as CustomImageStyle,
})
