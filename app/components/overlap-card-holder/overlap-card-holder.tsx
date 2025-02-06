import { ViewStyle } from 'react-native'
import React, { useMemo, JSX } from 'react'
import { useTheme } from '@theme'
import { CustomText, CustomView } from '../custom-native-components'
import { IconCard } from '../icon-card'
import { makeStyles } from './overlap-card-holder.styles'
import { CardType, DeckType } from '@assets'

interface OverlapCardHolderProps {
  cards: CardType[][]
  cardOverlapLeftMargin?: number
  cardOverlapTopMargin?: number
  cardHeight?: number
  cardWidth?: number
  style?: ViewStyle
  isBoardCard?: boolean
  noCardVisible?: boolean
  cardDeckAlignment?: 'left' | 'right'
  isDoubleBoard?: boolean
  backCardType?: DeckType
  frontCardType?: DeckType
}

export const OverlapCardHolder = (props: OverlapCardHolderProps): JSX.Element => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const {
    cards,
    cardOverlapLeftMargin = 19,
    cardOverlapTopMargin = 24,
    cardHeight = 30,
    cardWidth = 20,
    style = {},
    isBoardCard = false,
    noCardVisible = true,
    cardDeckAlignment = 'left',
    isDoubleBoard = false
    // backCardType = 'classic',
    // frontCardType = 'classic'
  } = props

  const frontCardType: DeckType = 'tabIcons'
  const backCardType: DeckType = 'classic'

  const cardsData = useMemo(() => {
    const cardsIcon: React.ReactNode[][] = []
    const totalRows = cards.length
    let cardComponentHeight = cardHeight
    let maxRowCard = 0
    let secondRowWidth = 0

    for (let row = 0; row < totalRows; row++) {
      if (row >= 1) {
        cards[row] = cards[row]?.filter((card: CardType, i: number) => card !== cards[0][i] && card !== 'folded')
      }

      cardsIcon.push([])
      maxRowCard = isBoardCard ? 5 : Math.max(maxRowCard, cards[row].length)

      if (isBoardCard && cards[row].length > 0 && (cards[0]?.length < 5 || isDoubleBoard)) {
        while (cards[row].length < 5) {
          cards[row]?.push('folded')
        }
      }

      if (row > 0 && cards[row].length > 0) cardComponentHeight += cardOverlapTopMargin

      for (let i = 0; i < cards[row].length; i++) {
        const backCard = cards[row][i]?.replace('folded', 'CB') as CardType
        cardsIcon[row]?.push(
          <IconCard
            key={`key${row}-${i}`}
            cardType={backCard}
            deckType={backCard === 'CB' ? backCardType : frontCardType}
            contentFit={'stretch'}
            style={[
              backCard === 'CB' ? styles.BackCardIcon : styles.CardIcon,
              styles.AbsolutePosition,
              { width: cardWidth, height: cardHeight },
              { top: row * cardOverlapTopMargin },
              cardDeckAlignment === 'left' ? { left: i * cardOverlapLeftMargin } : { right: i * cardOverlapLeftMargin }
            ]}
          />
        )
      }

      if (row === 1) {
        secondRowWidth = (cards[row].length - 1) * cardOverlapLeftMargin + cardWidth
      }
    }

    const totalCardWidth = (maxRowCard - 1) * cardOverlapLeftMargin + cardWidth

    return {
      cardsIcon,
      cardComponentHeight,
      maxRowCard,
      totalCardWidth,
      secondRowWidth
    }
  }, [cards, cardHeight, cardOverlapLeftMargin, cardWidth, isBoardCard, isDoubleBoard, cardOverlapTopMargin, backCardType, frontCardType, styles.BackCardIcon, styles.CardIcon, styles.AbsolutePosition, cardDeckAlignment])

  const { cardsIcon, cardComponentHeight, totalCardWidth, secondRowWidth } = cardsData

  if (cards[0]?.length <= 0) {
    if (noCardVisible) {
      const backCards: React.ReactNode[] = []
      for (let i = 0; i < 5; i++) {
        backCards?.push(
          <IconCard
            key={`back-card-${i}`}
            cardType={'CB'}
            deckType={backCardType}
            contentFit={'stretch'}
            style={[
              styles.BackCardIcon,
              styles.AbsolutePosition,
              { width: cardWidth, height: cardHeight },
              cardDeckAlignment === 'left' ? { left: i * cardOverlapLeftMargin } : { right: i * cardOverlapLeftMargin }
            ]}
          />
        )
      }

      return (
        <CustomView style={[styles.CardsContainer, { height: cardComponentHeight, width: totalCardWidth }, style]}>{backCards}</CustomView>
      )
    } else {
      return (
        <CustomView style={[styles.OverlapCardHolderContainer, { height: cardHeight }]}>
          <CustomText style={styles.NoCardText}> </CustomText>
        </CustomView>
      )
    }
  }

  return (
    <CustomView style={[styles.CardsContainer, { height: cardsIcon[1]?.length ? 1.5 * cardComponentHeight : cardComponentHeight, marginBottom: cardsIcon[1]?.length && -cardComponentHeight * 0.7, width: totalCardWidth }, style]}>
      {cardsIcon[0]}
      <CustomView style={[{ width: secondRowWidth }, styles.secondRowCard]}>{cardsIcon[1]}</CustomView>
      <CustomView style={[{ width: secondRowWidth }, styles.secondRowCard]}>{cardsIcon[2]}</CustomView>
    </CustomView>
  )
}
