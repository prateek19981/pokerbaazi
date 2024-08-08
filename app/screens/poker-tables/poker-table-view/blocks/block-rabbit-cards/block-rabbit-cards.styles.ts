import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { BlockCardSize } from '../block-open-cards/block-card'
import { styles as cardStyles } from '../block-open-cards/block-card.styles'
import { colors } from '@theme'

export const size = BlockCardSize.Larger
const initialLeft = 1.65 * cardStyles[size].width
const RABBIT_ON_CARD_SIZE = 14 * Device.tableScale

export const styles = StyleSheet.create({
  Container: {
    flexDirection: 'row',
    position: 'absolute',
    left: initialLeft,
    bottom: Device.tableHeight / 2 + cardStyles[BlockCardSize.Larger].height + 18,
    zIndex: 5,
  } as ViewStyle,

  CardSizeStyle: {
    width: cardStyles[size].width,
    height: cardStyles[size].height,
    borderRadius: cardStyles[size].borderRadius,
  } as ViewStyle,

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
  } as ImageStyle,

  CardBack: {
    width: '100%',
    height: '100%',
    backgroundColor: colors.palette.purple26F,
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  Rabbit: {
    height: cardStyles[size].height * 0.8,
    width: cardStyles[size].width * 0.8,
  } as ImageStyle,

  RabbitOnCard: {
    position: 'absolute',
    top: 4 * Device.tableScale,
    right: 4 * Device.tableScale,
    height: RABBIT_ON_CARD_SIZE,
    width: RABBIT_ON_CARD_SIZE,
  } as ImageStyle,

})
