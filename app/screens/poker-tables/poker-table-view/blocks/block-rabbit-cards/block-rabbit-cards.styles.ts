import { StyleSheet } from "react-native"
import { Device } from '@utils'
import { BlockCardSize } from '../block-open-cards/block-card'
import { styles as cardStyles } from '../block-open-cards/block-card.styles'
import { colors, fonts } from "@theme"

export const styles = StyleSheet.create({
  Container: {
    flexDirection: 'row',
    position: 'absolute',
    bottom: Device.tableHeight / 2 + cardStyles[BlockCardSize.Larger].height + 14,
    zIndex: 5,
  },
  LottieContainer: {
    position: 'absolute',
    top: 30 * Device.tableScale,
    left: -25 * Device.tableScale,
  },
  TapLottie: {
    width: 100,
    height: 100,
  },
  TapText: {
    color: colors.palette.orange,
    fontSize: 11,
    fontFamily: fonts.semibold,
    alignSelf: 'center',
    textAlign: 'center',
    width: 70,
    top: -30,
  },
  CardContainer: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    marginHorizontal: Device.tableScale,
  },
  Card: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    resizeMode: 'contain',
    zIndex: -1,
  },
  CardBack: {
    width: '200%',
    height: '150%',
    backgroundColor: colors.palette.purple26F,
    position: 'absolute',
  },
  Rabbit: {
    resizeMode: 'contain',
    position: 'absolute',
  },
})
