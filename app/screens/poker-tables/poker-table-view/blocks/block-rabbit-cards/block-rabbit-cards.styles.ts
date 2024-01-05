import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { BlockCardSize } from '../block-open-cards/block-card'
import { styles as cardStyles } from '../block-open-cards/block-card.styles'
import { colors } from '@theme'
import { CustomImageStyle } from '@components'

export const size = BlockCardSize.Larger
const initialLeft = 1.65 * cardStyles[size].width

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

  RabbitStyle: {
    height: cardStyles[size].height * 0.8,
    width: cardStyles[size].width * 0.8,
  },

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
