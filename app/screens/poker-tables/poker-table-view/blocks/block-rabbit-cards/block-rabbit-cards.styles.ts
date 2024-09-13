import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { BlockCardSize } from '../block-open-cards/block-card'
import { styles as cardStyles } from '../block-open-cards/block-card.styles'
import { colors } from '@theme'

export const size = BlockCardSize.Larger
export const doubleBoardSize = BlockCardSize.Medium
const initialLeft = Device.tableWidth / 2 - 2.5 * cardStyles[size].width - 3 * cardStyles[size].margin
const initialDoubleBoardLeft = Device.tableWidth / 2 - 2.5 * cardStyles[doubleBoardSize].width - 2 * cardStyles[doubleBoardSize].margin

export const styles = StyleSheet.create({
  Container: {
    flexDirection: 'row',
    position: 'absolute',
    zIndex: 5,
    left: initialLeft,
    bottom: Device.tableHeight / 2 + cardStyles[size].height / 2 + cardStyles[size].margin
  } as ViewStyle,

  DoubleBoardContainer: {
    left: initialDoubleBoardLeft,
    bottom: Device.tableHeight / 2 + cardStyles[doubleBoardSize].height / 2 + cardStyles[doubleBoardSize].margin
  } as ViewStyle,

  CardSizeStyle: {
    width: cardStyles[size].width,
    height: cardStyles[size].height,
    margin: cardStyles[size].margin,
    borderRadius: cardStyles[size].borderRadius
  } as ViewStyle,

  DoubleBoardCardSizeStyle: {
    width: cardStyles[doubleBoardSize].width,
    height: cardStyles[doubleBoardSize].height,
    margin: cardStyles[doubleBoardSize].margin,
    borderRadius: cardStyles[doubleBoardSize].borderRadius
  } as ViewStyle,

  CardContainer: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    marginHorizontal: Device.tableScale
  } as ViewStyle,

  Card: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    zIndex: -1
  } as ImageStyle,

  CardBack: {
    width: '100%',
    height: '100%',
    backgroundColor: colors.palette.purple26F,
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  Rabbit: {
    height: cardStyles[size].height * 0.8,
    width: cardStyles[size].width * 0.8
  } as ImageStyle,

  DoubleBoardRabbit: {
    height: cardStyles[doubleBoardSize].height * 0.8,
    width: cardStyles[doubleBoardSize].width * 0.8
  } as ImageStyle

})
