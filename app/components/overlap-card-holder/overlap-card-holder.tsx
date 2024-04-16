import { View, ViewStyle } from 'react-native'
import React from 'react'

import { useTheme } from '@theme'

import { CustomText } from '../custom-native-components'
import { IconCard } from '../icon-card'

import { makeStyles } from './overlap-card-holder.styles'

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

  const { cards, cardOverlapLeftMargin = 18, cardOverlapTopMargin = 24, cardHeight = 34, cardWidth = 23, style = {} } = props
  if (cards[0]?.length <= 0) {
    return (
      <View style={[styles.OverlapCardHolderContainer, { height: cardHeight }]}>
        <CustomText style={styles.NoCardText}>No Cards</CustomText>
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
          cardType={cards[row][i]}
          deckType={'classic'}
          resizeMode={'stretch'}
          style={[styles.CardIcon, styles.AbsolutePosition,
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
