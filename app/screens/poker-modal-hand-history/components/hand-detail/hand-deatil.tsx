import * as React from 'react'
import { FunctionComponent as Component } from 'react'
import { ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { styles } from './hand-detail.style'
import { IconCard } from '@components'
import { colors } from '@theme'

const items = [
  {
    id: '11',
    cards: ['Back', 'Back', 'Back', 'Back', 'Back'],
    info: [
      { event: 'SB', name: 'bluffinduce', action: 'SB', point: 4, isBet: false, isRaise: false, isCall: false },
      { event: 'BB', name: 'KingKong', action: 'BB', point: 8, isBet: false, isRaise: false, isCall: false },
      { event: 'UTG', name: 'Lambofgod', action: 'Raise', point: '', isBet: false, isRaise: true, isCall: false },
      { event: 'CO', name: 'lucifer', action: 'Bet', point: 16, isBet: true, isRaise: false, isCall: false },
      { event: 'BTN', name: 'queensboulhhh', action: 'Fold', point: 16, isBet: false, isRaise: false, isCall: false, isFold: true },
      { event: 'SB', name: 'Bazzigar', action: 'Fold', point: 8, isBet: false, isRaise: false, isCall: true },
    ]
  },
  {
    id: '12',
    cards: ['2H', '9C', 'JD', 'Back', 'Back'],
    info: [
      { event: 'SB', name: 'bluffinduce', action: 'SB', point: 4, isBet: false, isRaise: false, isCall: false },
      { event: 'SB', name: 'bluffinduce', action: 'SB', point: 4, isBet: false, isRaise: false, isCall: false },
      { event: 'SB', name: 'bluffinduce', action: 'SB', point: 4, isBet: false, isRaise: false, isCall: false },
      { event: 'SB', name: 'bluffinduce', action: 'SB', point: 4, isBet: false, isRaise: false, isCall: false },
      { event: 'SB', name: 'bluffinduce', action: 'SB', point: 4, isBet: false, isRaise: false, isCall: false },
    ]
  },
  {
    id: '13',
    cards: ['2H', '9C', 'JD', 'KC', 'Back'],
    info: [
      { event: 'SB', name: 'bluffinduce', action: 'SB', point: 4, isBet: false, isRaise: false, isCall: false },
      { event: 'SB', name: 'bluffinduce', action: 'SB', point: 4, isBet: false, isRaise: false, isCall: false },
      { event: 'SB', name: 'bluffinduce', action: 'SB', point: 4, isBet: false, isRaise: false, isCall: false },
      { event: 'SB', name: 'bluffinduce', action: 'SB', point: 4, isBet: false, isRaise: false, isCall: false },
      { event: 'SB', name: 'bluffinduce', action: 'SB', point: 4, isBet: false, isRaise: false, isCall: false },
    ]
  },
  {
    id: '14',
    cards: ['2H', '9C', 'JD', 'KC', '7H'],
    info: [
      { event: 'SB', name: 'bluffinduce', action: 'SB', point: 4, isBet: false, isRaise: false, isCall: false },
      { event: 'SB', name: 'bluffinduce', action: 'SB', point: 4, isBet: false, isRaise: false, isCall: false },
      { event: 'SB', name: 'bluffinduce', action: 'SB', point: 4, isBet: false, isRaise: false, isCall: false },
      { event: 'SB', name: 'bluffinduce', action: 'SB', point: 4, isBet: false, isRaise: false, isCall: false },
      { event: 'SB', name: 'bluffinduce', action: 'SB', point: 4, isBet: false, isRaise: false, isCall: false },
    ]
  },
]
export interface HandDetailProps {

}

export const HandDetail: Component<HandDetailProps> = props => {
  return (
    <ScrollView style={styles.ScrollView} >
      <View style={styles.Container}>
        {items.map((item, index) => {
          return (
            <View key={item.id} style={styles.ItemContainer}>
              <View style={styles.ItemHeader}>
                <View style={styles.HeaderItemEventContainer}>
                  <Text style={styles.ItemHeaderText} >Preflop</Text>
                </View>
                <View style={styles.ItemHeaderCardContainer}>
                  {item.cards.map((card, index) => {
                    return <IconCard key={`${card}-${index}`} card={card} style={[styles.cardIcon, index === 2 && styles.ThirdCardMargin, [3, 4].includes(index) && styles.LastCardsMargin]}/>
                  })}
                </View>
              </View>
              <View style={styles.ItemInfoContainer}>
                {item.info.map((infoRow, indexRow) => {
                  const backgroundColor = infoRow.isRaise ? 'yellow03' : infoRow.isBet ? 'blueC9' : infoRow.isFold ? 'green95' : infoRow.isCall ? 'green73' : 'black46'
                  const textColor = infoRow.isCall || infoRow.isBet || infoRow.isRaise || infoRow.isFold ? colors.palette.white : colors.palette.grey9A
                  return (
                    <View key={`itemRow${indexRow}`} style={styles.ItemInfoRow}>
                      <View style={styles.InfoRowLeftBox}>
                        <View style={styles.EventTextContainer}>
                          <Text style={styles.EventText}>{infoRow.event}</Text>
                        </View>
                      </View>
                      <View style={styles.InfoRowRightBox}>
                        <View style={styles.PlayerEventInfo} >
                          <View style={styles.PlayerNameConatiner}>
                            <Text numberOfLines={1} style={styles.ItemText} >{infoRow.name}</Text>
                          </View>
                          <View style={[styles.ActionTextContainer, { backgroundColor: colors.palette[backgroundColor] }]}>
                            <Text style={[styles.EventText, { color: textColor }]}>{infoRow.action}</Text>
                          </View>
                        </View>
                        <Text style={styles.ItemText} >{infoRow.point}</Text>
                      </View>
                    </View>
                  )
                })}
              </View>
            </View>
          )
        })}
      </View>
    </ScrollView>
  )
}
