import React, { memo } from 'react'
import { View } from 'react-native'

import { CustomFastText, CustomImageBackground, IconCard } from '@components'
import { convertNumberToCommasKLC, images, ScrollView } from '@utils'
import { useStores } from '@models'

import { styles } from './hand-summary.style'
import { PokerGameUtils } from '../../../../poker-table-main/utils'
import { PokerModalHandHistoryDataRef } from '../../poker-modal-hand-history.props'
import { HandText } from '../hand-text/hand-text'

export interface HandSummaryProps {
  data?: PokerModalHandHistoryDataRef
  handIndex?: number
  showEvChop?: boolean
}

const HoleCards = (props) => {
  const { holeCards } = props
  const cards = []
  for (let i = 0; i < holeCards.length; i++) {
    cards.push(<IconCard key={`key${i}`} cardType={holeCards[i]} style={[styles.cardIcon, styles.AbsolutePosition, { left: i * 15, }]} />)
  }
  return (
    <View style={styles.HoleCardsContainer}>
      {cards}
    </View>
  )
}

export const HandSummary = memo((props: HandSummaryProps) => {
  const { data, handIndex } = props
  const store = useStores()
  const { communityCards = [], communityCardsRIT = [], totalPot = 0, playerDetails = [], bigBlind = data.gameBigBlind || 1 } = data.handHistory[handIndex] || { }

  console.log({ communityCards })

  return (
    <ScrollView style={styles.ScrollView}>
      {playerDetails.length > 0 && (
        <View style={styles.HeaderContainer}>
          <View style={styles.LeftHeaderBox} >
            <CustomFastText numberOfLines={1} style={styles.ItemText}>Community Cards</CustomFastText>

            <View style={styles.CommunityCardContainer}>
              {communityCards.map((card, index) =>
                <IconCard key={`${card}-${index}`} cardType={card} style={styles.cardIcon}/>
              )}
            </View>
            <View style={styles.CommunityCardRITContainer}>
              {communityCardsRIT && communityCardsRIT.map((card, index) =>
                communityCards.find(item => item === card)
                  ? <View key={`${card}-${index}`} style={styles.cardIcon}/>
                  : <IconCard key={`${card}-${index}`} cardType={card} style={[styles.cardIcon, styles.RITCard]}/>
              )}
            </View>
          </View>
          <View style={styles.RightHeaderBox}>
            <CustomFastText style={styles.PotAmountText}>{convertNumberToCommasKLC(totalPot, true, false, false)} ({PokerGameUtils.getFormattedGameBalance(totalPot, bigBlind, true)})</CustomFastText>
            <CustomFastText style={styles.TotalPotText}>Total Pot</CustomFastText>
          </View>
        </View>
      )}

      {playerDetails.map((item) => {
        const isSelf = item.username === store.AuthStore.userNickname
        return (
          <View key={item.username} style={styles.ItemContainer}>
            <View style={styles.ItemLeftBox} >
              <View style={styles.PlayerNameContainer}>
                <CustomFastText style={styles.PositionText}>{item.userPosition}</CustomFastText>

                <CustomFastText numberOfLines={1} style={isSelf ? styles.ItemSelfText : styles.ItemText}>{item.username}</CustomFastText>
              </View>
              <HoleCards holeCards={item.holeCards} />
            </View>
            <View style={styles.ItemRightBox}>
              {item?.evChopDetails?.isAvailed && <CustomImageBackground source={images['image_ev_used_bg']} style={styles.EVBorder} resizeMode={'contain'}><CustomFastText style={styles.EVText}>EV Used</CustomFastText></CustomImageBackground>}
              <CustomFastText style={[styles.PointText, item.winningAmount < 0 ? styles.RedText : styles.GreenText, item?.evChopDetails?.isAvailed ? {} : styles.MarginTop]}>
                {`${item.winningAmount > 0 ? '+' : ''}`}{convertNumberToCommasKLC(item.winningAmount, true, false, false)} ({PokerGameUtils.getFormattedGameBalance(item.winningAmount, bigBlind, true)})
              </CustomFastText>
              <HandText item={item} />
            </View>
          </View>
        )
      })}
    </ScrollView>
  )
})
