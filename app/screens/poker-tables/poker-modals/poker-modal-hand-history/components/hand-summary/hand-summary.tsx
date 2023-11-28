import React, { forwardRef, memo, useImperativeHandle, useRef, useState } from 'react'
import { Text, View } from 'react-native'

import { CustomImageBackground, CustomText, GenericErrorLottie, IconCard } from '@components'
import { convertNumberToCommasKLC, images, ScrollView } from '@utils'
import { useStores } from '@models'
import { colors } from '@theme'
import { translate } from '@translate'

import { styles } from './hand-summary.style'
import { PokerGameUtils } from '../../../../poker-table-main/utils'

export interface HandSummaryProps {
  handHistoryRef?: any
  bigBlind?: number
  showEvChop?: boolean
}

const HoleCards = (props) => {
  const { holeCards } = props
  const cards = []
  for (let i = 0; i < holeCards.length; i++) {
    cards.push(<IconCard key={`key${i}`} card={holeCards[i]} style={[styles.cardIcon, styles.AbsolutePosition, { left: i * 15, }]} />)
  }
  return (
    <View style={styles.HoleCardsContainer}>
      {cards}
    </View>
  )
}

export const HandSummary = memo(forwardRef((props: HandSummaryProps, ref) => {
  const store = useStores()
  const [handIndex, setHandIndex] = useState(-1)
  const { communityCards = [], communityCardsRIT = [], totalPot = 0, playerDetails = [], bigBlind, showEvChop = true, totalEVChop = 0 } = props.handHistoryRef.current[handIndex] || { }
  const noRecordAvailable = useRef<Text>(null)
  const updateHandIndex = useRef((index: number) => { setHandIndex(index) }).current
  const setNoRecordAvailable = (bool: boolean) => { noRecordAvailable.current?.setNativeProps({ display: bool ? 'flex' : 'none' }) }

  useImperativeHandle(ref, () => ({ updateHandIndex, handIndex, setNoRecordAvailable }))

  const renderHandText = (item) => {
    if (item.isFold) {
      return <CustomText style={[styles.EventText, { backgroundColor: colors.palette.green36, color: colors.palette.black21 }]}>FOLD</CustomText>
    } else if (item.isMuck) {
      return <CustomText style={[styles.EventText, { backgroundColor: colors.palette.black }]}>MUCK</CustomText>
    } else {
      return (
        <View style={styles.HandTextView}>
          {item.handRank?.map((hand, index) => (
            <CustomText key={`${hand.rank}-${index}`} style={[styles.WinTypeText, !hand.isWin && styles.LoseTypeText]}>
              {hand.rank}
              {index !== item.handRank.length - 1 && ','}
            </CustomText>
          ))}
        </View>
      )
    }
  }

  return (
    <ScrollView style={styles.ScrollView}>
      <View ref={noRecordAvailable} style={styles.Center}>
        <GenericErrorLottie
          detail={translate(`emptyStateMessages.noHandHistoryAvailableText`)}
          lottieSource={images['image_no_results']}
          isLottie={false}
          isImage={true}
        />
      </View>

      {playerDetails.length > 0 && (
        <View style={styles.HeaderContainer}>
          <View style={styles.LeftHeaderBox} >
            <CustomText numberOfLines={1} style={styles.ItemText}>Community Cards</CustomText>

            <View style={styles.CommunityCardContainer}>
              {communityCards.map((card, index) =>
                <IconCard key={`${card}-${index}`} card={card} style={styles.cardIcon}/>
              )}
            </View>
            <View style={styles.CommunityCardRITContainer}>
              {communityCardsRIT && communityCardsRIT.map((card, index) =>
                communityCards.find(item => item === card)
                  ? <View key={`${card}-${index}`} style={styles.cardIcon}/>
                  : <IconCard key={`${card}-${index}`} card={card} style={[styles.cardIcon, styles.RITCard]}/>
              )}
            </View>
          </View>
          <View style={styles.RightHeaderBox}>
            <CustomText style={styles.PotAmountText}>{convertNumberToCommasKLC(totalPot, true, false, false)} ({PokerGameUtils.getFormattedGameBalance(totalPot, bigBlind || props.bigBlind, true)})</CustomText>
            <CustomText style={styles.TotalPotText}>Total Pot</CustomText>
          </View>
        </View>
      )}

      {playerDetails.map((item) => {
        const isSelf = item.username === store.AuthStore.userNickname
        return (
          <View key={item.username} style={styles.ItemContainer}>
            <View style={styles.ItemLeftBox} >
              <View style={styles.PlayerNameContainer}>
                <CustomText style={styles.PositionText}>{item.userPosition}</CustomText>

                <CustomText numberOfLines={1} style={isSelf ? styles.ItemSelfText : styles.ItemText}>{item.username}</CustomText>
              </View>
              <HoleCards holeCards={item.holeCards} />
            </View>
            <View style={styles.ItemRightBox}>
              {item?.evChopDetails?.isAvailed && <CustomImageBackground source={images['image_ev_used_bg']} style={styles.EVBorder} resizeMode={'contain'}><CustomText style={styles.EVText}>EV Used</CustomText></CustomImageBackground>}
              <CustomText style={[styles.PointText, item.winningAmount < 0 ? styles.RedText : styles.GreenText, item?.evChopDetails?.isAvailed ? {} : styles.MarginTop]}>
                {`${item.winningAmount > 0 ? '+' : ''}`}{convertNumberToCommasKLC(item.winningAmount, true, false, false)} ({PokerGameUtils.getFormattedGameBalance(item.winningAmount, bigBlind || props.bigBlind, true)})
              </CustomText>
              {renderHandText(item)}
            </View>
          </View>
        )
      })}
    </ScrollView>
  )
}))
