import React, { forwardRef, memo, useImperativeHandle, useRef, useState } from 'react'
import { Text, View } from 'react-native'

import { CustomImage, CustomImageBackground, CustomText, GenericErrorLottie, IconCard } from '@components'
import { convertNumberToCommasKLC, images, ScrollView } from '@utils'
import { useStores } from '@models'
import { translate } from '@translate'
import { colors } from '@theme'

import { styles } from './hand-detail.style'
import { PokerGameUtils } from '../../../../poker-table-main/utils'

const getActionColorTheme = (action) => {
  switch (action) {
    case 'FOLD': return { backgroundColor: colors.palette.green36, color: colors.palette.black21 }
    case 'BET': return { backgroundColor: colors.palette.blueC9, color: colors.palette.white }
    case 'RAISE': return { backgroundColor: colors.palette.orangeD3, color: colors.palette.white }
    case 'CALL': return { backgroundColor: colors.palette.green4C, color: colors.palette.white }
    case 'CHECK': return { backgroundColor: colors.palette.green4C, color: colors.palette.white }
    case 'ALL IN': return { backgroundColor: colors.palette.redA8, color: colors.palette.white }
    case 'SB': return { backgroundColor: colors.palette.blueC9, color: colors.palette.white }
    case 'BB': return { backgroundColor: colors.palette.blueC9, color: colors.palette.white }
    default: return { backgroundColor: colors.palette.black46, color: colors.palette.white }
  }
}

const RoundNameText = {
  'preFlop': 'Preflop',
  'flop': 'Flop',
  'turn': 'Turn',
  'river': 'River'
}

const FrontCardCount = {
  'preFlop': 0,
  'flop': 3,
  'turn': 4,
  'river': 5
}

const playerActionText = (action) => {
  switch (action) {
    case 'SB': return 'SB'
    case 'BB': return 'BB'
    case 'CALL': return 'Call'
    case 'FOLD': return 'Fold'
    case 'CHECK': return 'Check'
    case 'OTHER': return 'Other'
    case 'RAISE': return 'Raise'
    case 'ALL IN': return 'All in'
    case 'POSTBB': return 'Post BB'
    case 'STRADDLE': return 'Straddle'
    default: return action
  }
}

export interface HandDetailProps {
  handHistoryRef?: any
  bigBlind?: any
  showEvChop?: boolean
}

const HoleCards = (props) => {
  const { holeCards } = props
  const cards = []
  for (let i = 0; i < holeCards.length; i++) {
    cards.push(<IconCard key={`key${i}`} card={holeCards[i]} style={[styles.cardIcon, styles.AbsolutePosition, { left: i * 15, }]} />)
  }
  return (
    <View style={styles.HoleCardsContainer} >
      {cards}
    </View>
  )
}

export const HandDetail = memo(forwardRef((props: HandDetailProps, ref) => {
  const store = useStores()
  const [handIndex, setHandIndex] = useState(-1)
  let { roundDetails = {}, communityCards = [], playerDetails = [], communityCardsRIT = [], totalPot = 0, bigBlind, showEvChop = true, totalEVChop = 0 } = props.handHistoryRef.current?.[handIndex] || { }
  roundDetails = Object.entries(roundDetails)
  const lastRound = roundDetails.findLast(([roundName, roundInfo]) => roundInfo.length !== 0)
  const noRecordAvailable = useRef<Text>(null)
  const summaryRef = useRef<View>(null)
  const updateHandIndex = useRef((index: number) => { setHandIndex(index) }).current

  const renderHandText = (item) => {
    if (item.isFold) {
      return <CustomText style={[styles.EventText, styles.FoldText]}>FOLD</CustomText>
    } else if (item.isMuck) {
      return <CustomText style={[styles.EventText, styles.MuckText]}>MUCK</CustomText>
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

  const setNoRecordAvailable = (bool: boolean) => {
    noRecordAvailable.current &&
    noRecordAvailable.current.setNativeProps({ display: bool ? 'flex' : 'none' })
    summaryRef.current &&
    summaryRef.current.setNativeProps({ display: !bool ? 'flex' : 'none' })
  }

  useImperativeHandle(ref, () => ({ updateHandIndex, handIndex, setNoRecordAvailable }))

  return (
    <ScrollView style={styles.ScrollView} contentContainerStyle={styles.ScrollViewContentContainer} showsVerticalScrollIndicator={false}>
      <View ref={noRecordAvailable} style={styles.Center}>
        <GenericErrorLottie
          detail={translate(`emptyStateMessages.noHandHistoryAvailableText`)}
          lottieSource={images['image_no_results']}
          isLottie={false}
          isImage={true}
        />
      </View>

      {roundDetails.map(([roundName, roundInfo]) => {
        if (!roundInfo || roundInfo.length === 0) return null
        return (
          <View key={roundName}>
            <View style={styles.ItemHeader}>
              <CustomText style={styles.ItemHeaderText} >{RoundNameText[roundName]}</CustomText>

              <View style={styles.ItemHeaderCardContainer}>
                {communityCards.map((card, index) => {
                  return (
                    FrontCardCount[roundName] > index && <IconCard key={`${card}-${index}`} card={card} style={[styles.cardIcon, [3, 4].includes(index) && styles.LastCardsMargin]}/>
                  )
                })}
              </View>
              {showEvChop && totalEVChop !== 0 && roundName === lastRound[0] && <CustomImageBackground source={images['image_ev_used_bg']} style={styles.RoundsEVBorder} resizeMode={'contain'}><CustomText style={styles.EVText}>EV Used</CustomText></CustomImageBackground>}
            </View>
            {roundInfo.map((infoRow, indexRow) => {
              const { backgroundColor, color } = getActionColorTheme(infoRow.userAction)
              const isSelf = infoRow.username === store.AuthStore.userNickname
              return (
                <View key={`itemRow${indexRow}`} style={styles.ItemInfoRow}>
                  <CustomText style={styles.EventText}>{infoRow.userPosition}</CustomText>

                  <View style={styles.InfoRowRightBox}>
                    <View style={styles.PlayerEventInfo} >
                      <CustomText numberOfLines={1} style={isSelf ? styles.ItemSelfRoundText : styles.ItemText} >{infoRow.username}</CustomText>

                      <CustomText style={[styles.EventText, { backgroundColor, color }]}>{playerActionText(infoRow.userAction)}</CustomText>

                    </View>
                    <CustomText style={styles.ItemText} >{`${Number(infoRow.amount) === 0 ? '' : convertNumberToCommasKLC(infoRow.amount, false, true, false)}`} {Number(infoRow.amount) === 0 ? '' : `(${PokerGameUtils.getFormattedGameBalance(infoRow.amount, bigBlind || props.bigBlind, true)})`}</CustomText>
                  </View>
                </View>
              )
            })}

          </View>
        )
      })}
      <View style={styles.EVDetailContainer}>
          {showEvChop && totalEVChop !== 0 && playerDetails.map((item) => {
            const isSelf = item.username === store.AuthStore.userNickname
            if (item.evChopDetails.amountWon === 0) {
              return null
            }
            return (
              <CustomImageBackground source={images['image_ev_line_bg']} key={item.username} style={styles.EVContainer} resizeMode={'contain'}>
                <View style={styles.EVUserRow}>
                  <CustomText numberOfLines={1} style={isSelf ? styles.ItemSelfText : styles.ItemText}>{item.username}</CustomText>
                  <CustomText style={styles.EVPointText}>
                    {convertNumberToCommasKLC(item.evChopDetails.amountWon, true, false, item.evChopDetails.amountWon >= 100)} ({store.PokerTables.getFormattedBalance(item.evChopDetails.amountWon, bigBlind || props.bigBlind, false, true)})
                  </CustomText>
                </View>
                <View style={styles.EVStatsRow}>
                  <CustomText style={styles.EVStatsText}>Pot: </CustomText>
                  <CustomText style={styles.EVStatsBoldText}>{item.evChopDetails.potAmount}</CustomText>
                  <CustomText style={styles.EVStatsDivider}>  |  </CustomText>
                  <CustomText style={styles.EVStatsText}>Equity: </CustomText>
                  <CustomText style={styles.EVStatsBoldText}>{item.evChopDetails.equity}%</CustomText>
                </View>
              </CustomImageBackground>
            )
          })}
      </View>
      <View style={styles.ItemShowdownHeader}>
        <View ref={summaryRef} style={styles.SummaryItemHeader}>
          <CustomText style={styles.ItemHeaderText}>Summary</CustomText>
        </View>
        {playerDetails.length > 0 && (
          <View style={styles.HeaderContainer}>
            <View style={styles.LeftHeaderBox} >
              <CustomText numberOfLines={1} style={styles.ItemTextCommunityCards}>Community Cards</CustomText>

              <View style={styles.CommunityCardContainer}>
                {communityCards.map((card, index) =>
                  <IconCard key={`${card}-${index}`} card={card} style={styles.cardIcon}/>
                )}
              </View>
              <View style={styles.CommunityCardRITContainer}>
                {communityCardsRIT && communityCardsRIT.map((card, index) =>
                  communityCards.find(item => item === card)
                    ? <View key={index} style={styles.cardIcon}/>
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
                <HoleCards holeCards={item.holeCards}/>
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
      </View>
    </ScrollView>
  )
}))
