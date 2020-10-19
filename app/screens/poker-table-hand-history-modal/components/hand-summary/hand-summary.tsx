import * as React from 'react'
import { FunctionComponent as Component } from 'react'
import { ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { styles } from './hand-summary.style'
import { IconCard } from '@components'
import card from '../../../poker-table-view/blocks/block-open-cards/components/card'

export interface HandSummaryProps {

}

const cards = ['2H', '9C', 'JD', 'KC', '7H']
const items = [
  {
    name: 'Cardquant',
    event: 'CO',
    cards: ['2H', '9C', 'JD', 'KC', '7H'],
    action: 'Fold',
    point: -16
  },
  {
    name: 'Lucifer',
    event: 'UTG',
    cards: [],
    action: 'Fold',
    point: 0
  },
  {
    name: 'Coronavirus',
    event: 'SB',
    cards: ['2H', '9C', 'JD', 'KC', '7H'],
    action: 'Fold',
    point: +44.80
  },
  {
    name: 'KingKong',
    event: 'BB',
    cards: ['2H', '9C', 'JD', 'KC', '7H'],
    action: 'Fold',
    point: -16
  },
  {
    name: 'Winterhascome',
    event: 'BTN',
    cards: ['2H', '9C', 'JD', 'KC', '7H'],
    action: 'Fold',
    point: -16
  },
]

export const HandSummary: Component<HandSummaryProps> = props => {
  return (
    <ScrollView style={styles.ScrollView} >
      <View style={styles.Container} >
        {items.map((item, index) => {
          return (
            <View key={item.name} style={styles.ItemContainer}>
              <View style={styles.ItemLeftBox} >
                <View style={styles.PlayerNameContainer}>
                  <Text numberOfLines={1} style={styles.ItemText}>{item.name}</Text>
                </View>
                <View style={styles.LeftBoxDataContainer}>
                  <View style={styles.HandTypeContainer}>
                    <Text style={styles.ItemText}>{item.event}</Text>
                  </View>
                  <BackCards numberOfCards={4} />
                </View>
              </View>
              <View style={styles.ItemRightBox}>
                <View style={styles.ItemRightBoxTitleContainer}>
                  <Text style={styles.ItemText}>{item.action}</Text>
                  <Text style={[styles.ItemText, styles.PointText, item.point < -1 ? styles.RedText : styles.GreenText]}>{item.point}</Text>
                </View>
                <View style={styles.RightBoxCardContainer}>
                  {item.cards.map((card, index) => {
                    return <IconCard key={`${card}-${index}`} card={card} style={[styles.cardIcon, [3, 4].includes(index) && styles.LastCardsMargin]}/>
                  })}
                </View>
              </View>
            </View>
          )
        })}
      </View>
    </ScrollView>
  )
}

const BackCards = (props) => {
  const { numberOfCards = 1 } = props
  const cards = []
  for (let i = 0; i < numberOfCards; i++) {
    cards.push(<IconCard key={`key${i}`} style={[styles.cardIcon, styles.AbsolutePosition, { left: i * 10 }]} />)
  }
  return (
    <View style={styles.BackCardContainer} >
      {cards}
    </View>
  )
}
