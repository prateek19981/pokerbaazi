import { IconCard } from '../icon-card/icon-card'
import { makeStyles } from './overlap-card-holder.styles'
import { Text, View, ViewStyle } from 'react-native'
import React from 'react'
import { useTheme } from '@theme'

interface OverlapCardHolderProps {
  cards: any[],
  cardOverlapLeftMargin?: number
  cardOverlapTopMargin?: number
  cardHeight?: number
  cardWidth?: number
  style?: ViewStyle
}

export const OverlapCardHolder = (props: OverlapCardHolderProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { cards, cardOverlapLeftMargin = 18, cardOverlapTopMargin = 24, cardHeight = 37, cardWidth = 24, style = {} } = props
  if (cards[0]?.length <= 0) {
    return (
      <View style={[styles.CardsContainer, { height: cardHeight, alignItems: 'center' }]}>
        <Text style={styles.noCardText}>NO CARDS</Text>
      </View>
    )
  }
  const cardsIcon = []
  const totalRows = cards.length
  let cardComponentHeight = cardHeight
  let maxRowCard = 0

  for (let row = 0; row < totalRows; row++) {
    cardsIcon.push([])
    maxRowCard = Math.max(maxRowCard, cards[row].length)
    if (row > 0 && cards[row].length > 0) cardComponentHeight += cardOverlapTopMargin
    for (let i = 0; i < cards[row].length; i++) {
      cardsIcon[row].push(
        <IconCard
          key={`key${i}`}
          card={cards[row][i]}
          style={[styles.cardIcon, styles.AbsolutePosition,
            { width: cardWidth, height: cardHeight },
            { left: i * cardOverlapLeftMargin, top: row * cardOverlapTopMargin }
          ]}
        />
      )
    }
  }
  return (
    <View style={[styles.CardsContainer, { height: cardComponentHeight, width: (maxRowCard - 1) * cardWidth }, style]}>
      {cardsIcon}
    </View>
  )
}
