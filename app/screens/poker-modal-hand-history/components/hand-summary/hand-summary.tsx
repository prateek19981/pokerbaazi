import * as React from 'react'
import { forwardRef, FunctionComponent as Component, memo, useImperativeHandle, useRef, useState } from 'react'
import { ActivityIndicator, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { styles } from './hand-summary.style'
import { IconCard } from '@components'
import card from '../../../poker-table-view/blocks/block-open-cards/components/card'
import { convertNumberToCommasKLC } from '@utils'

export interface HandSummaryProps {
  handStrengthDetailsRef?: any
}

export const HandSummary = memo(forwardRef((props: HandSummaryProps, ref) => {
  const [handID, setHandID] = useState('')
  const { communityCards = [], communityCardsRIT = [], totalPot = 0, playerDetails = [] } = props.handStrengthDetailsRef.current?.[handID] || {}
  const noRecordAvailable = useRef(null)
  const updateHandID = useRef((id) => {
    setHandID(id)
  }).current

  const setNoRecordAvailable = (bool) => {
    noRecordAvailable.current.setNativeProps({ display: bool ? 'flex' : 'none' })
  }

  useImperativeHandle(ref, () => ({
    updateHandID,
    currentHandID: handID,
    setNoRecordAvailable
  }))

  return (
    <ScrollView style={styles.ScrollView} contentContainerStyle={styles.ScrollContentContainer}>
      <View style={styles.Container}>
        <View ref={noRecordAvailable} style={[styles.Center, { display: 'none' }]}>
          <Text style={styles.NoHandText}>
            No Hand Summary Available.
          </Text>
        </View>
        {playerDetails.length > 0 && (
          <View style={styles.HeaderContainer}>
            <View style={styles.LeftHeaderBox} >
              <View style={styles.PlayerNameContainer}>
                <Text numberOfLines={1} style={styles.ItemText}>Community Cards</Text>
              </View>
              <View style={styles.CommunityCardContainer}>
                {communityCards.map((card, index) => {
                  return <IconCard key={`${card}-${index}`} card={card} style={styles.cardIcon}/>
                })}
              </View>
              <View style={styles.CommunityCardRITContainer}>
                {communityCardsRIT && communityCardsRIT.map((card, index) => {
                  return <IconCard key={`${card}-${index}`} card={card} style={[styles.cardIcon, styles.RITCard]}/>
                })}
              </View>
            </View>
            <View style={styles.RightHeaderBox}>
              <Text style={styles.PotAmountText}>{convertNumberToCommasKLC(+totalPot)}</Text>
              <Text style={styles.TotalPotText}>Total Pot</Text>
            </View>
          </View>
        )}
        {playerDetails.map((item, index) => {
          return (
            <View key={item.username} style={styles.ItemContainer}>
              <View style={styles.ItemLeftBox} >
                <View style={styles.PlayerNameContainer}>
                  <View style={styles.HandTypeContainer}>
                    <Text style={styles.PositionText}>{item.playerPosition}</Text>
                  </View>
                  <Text numberOfLines={1} style={styles.ItemText}>{item.username}</Text>
                </View>
                <HoleCards holeCards={item.holeCards}/>
              </View>
              <View style={styles.ItemRightBox}>
                <Text style={[styles.PointText, +item.winnings < -1 ? styles.RedText : styles.GreenText]}>{`${+item.winnings >= 0 ? '+' : '-'}`}{convertNumberToCommasKLC(Math.abs(+item.winnings))}</Text>
                <Text style={styles.WinTypeText}>{item.winType}</Text>
              </View>
            </View>
          )
        })}
      </View>
    </ScrollView>
  )
}))

const HoleCards = (props) => {
  const { holeCards } = props
  const cards = []
  for (let i = 0; i < holeCards.length; i++) {
    cards.push(<IconCard key={`key${i}`} card={holeCards[i]} style={[styles.cardIcon, styles.AbsolutePosition, { left: i * 15 }]} />)
  }
  return (
    <View style={styles.HoleCardsContainer} >
      {cards}
    </View>
  )
}
