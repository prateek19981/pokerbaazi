import { CustomFastText, CustomImage, CustomLinearGradient } from '@components'
import React, { memo } from 'react'
import { StyleProp, View, ViewStyle } from 'react-native'
import { HAND_RANK_POINT_GRADIENT_COLORS, styles } from './player-hand.styles'
import { ErrorHandler, OFCHandHistoryPlayerDetailsInterface, OFCPointsInterface } from '@services'
import { CARD_SUITS } from '@constants'
import { CardType, getImage, getPokerDeckCardImage } from '@assets'

interface PlayerHandProps {
  playerDetails: OFCHandHistoryPlayerDetailsInterface
}

export const getOFPCardRank = (rank: string) => {
  if (rank === '11') return 'J'
  else if (rank === '12') return 'Q'
  else if (rank === '13') return 'K'
  else if (rank === '14') return 'A'
  else {
    ErrorHandler.log(`Not found rank in OFC Hand History: ${JSON.stringify({ rank })}`)
    return null
  }
}

export const getOFPCardSuit = (suit: string) => {
  if (suit === CARD_SUITS.HEART) return 'H'
  else if (suit === CARD_SUITS.SPADE) return 'S'
  else if (suit === CARD_SUITS.CLUB) return 'C'
  else if (suit === CARD_SUITS.DIAMOND) return 'D'
  else {
    ErrorHandler.log(`Not found suit in OFC Hand History: ${JSON.stringify({ suit })}`)
    return null
  }
}

export const getOFPCardImage = (card) => {
  const cardsSplitted = card.split('_')
  const cardSuit = getOFPCardSuit(String(cardsSplitted[0]))
  const cardRank = Number(cardsSplitted[1]) > 10
    ? getOFPCardRank(String(cardsSplitted[1]))
    : String(cardsSplitted[1])

  return getPokerDeckCardImage('fourColor', `${cardRank.toUpperCase()}${cardSuit.toUpperCase()}` as CardType)

}

const BlankPoints: OFCPointsInterface = { totalPoints: 0, royaltyPoints: 0, boardPoints: 0, scoopPoints: 0 }

const transformOFCPoint = (point: number) => {
  return `${point >= 0 ? '+' : ''}${point}`
}

interface HandRankingProps {
  rowPoint: OFCPointsInterface
  style: StyleProp<ViewStyle>
}
const HandRanking = (props: HandRankingProps) => {
  const { rowPoint, style } = props
  const pointText = `${transformOFCPoint(rowPoint.totalPoints)} (${transformOFCPoint(rowPoint.royaltyPoints)}) (${transformOFCPoint(rowPoint.boardPoints)})`
  return (
    <CustomLinearGradient colors={HAND_RANK_POINT_GRADIENT_COLORS} useAngle={true} angle={90} style={[styles.HandPointContainer, style]}>
      <CustomFastText style={[styles.HandPointText, rowPoint.totalPoints < 0 && styles.HandPointTextNegative]}>{pointText}</CustomFastText>
    </CustomLinearGradient>
  )
}

interface TotalPointsProps {
  totalPoints: OFCPointsInterface
}
const TotalPoints = (props: TotalPointsProps) => {
  const { totalPoints } = props
  const scoopText = totalPoints.scoopPoints !== 0 ? `(${'Scoop'}${transformOFCPoint(totalPoints.scoopPoints)})` : ''
  const totalPointsText = `${transformOFCPoint(totalPoints.totalPoints)} (${transformOFCPoint(totalPoints.royaltyPoints)}) (${transformOFCPoint(totalPoints.boardPoints)}) ${scoopText}`
  return (
    <CustomFastText style={[styles.TotalPoints, totalPoints.totalPoints < 0 && styles.LossText]}>{totalPointsText}</CustomFastText>
  )
}

const PlayerHandComponent = (props: PlayerHandProps) => {

  const { playerDetails } = props

  const {
    userName = '',
    discardCards = [],
    bottomHand = [],
    middleHand = [],
    topHand = [],
    totalWin = 0,
    bottomHandPoints = BlankPoints,
    middleHandPoints = BlankPoints,
    topHandPoints = BlankPoints,
    totalPoints = BlankPoints,
    isFoul = false,
    isFantasy = false,
  } = playerDetails || {}

  return (
    <View style={styles.HandHistoryItem}>
      <View style={styles.HandHistoryUserItem}>
        <CustomFastText style={styles.BadgeUsername}>{userName}</CustomFastText>
        <CustomFastText style={[styles.ProfitLossText, totalWin < 0 && styles.LossText]}>{totalWin}</CustomFastText>
      </View>
      <View style={styles.HandHistoryContainerItem}>
        <View style={styles.LeftHandHistoryItemContainer}>
          {bottomHand.map((card, index) => (
            <CustomImage key={index} source={getOFPCardImage(card)} style={styles.Card} />
          ))}
          {middleHand.map((card, index) => (
            <CustomImage key={index} source={getOFPCardImage(card)} style={styles.Card} />
          ))}
          {topHand.map((card, index) => (
            <CustomImage key={index} source={getOFPCardImage(card)} style={styles.Card} />
          ))}
          <CustomImage source={undefined} style={styles.Card} />
          <CustomImage source={undefined} style={styles.Card} />
          <TotalPoints totalPoints={totalPoints} />
          {isFantasy ? <CustomImage source={getImage('image_fantasy_badge_hand_history')} style={styles.FantasyBadge} /> : null}
          {isFoul ? <CustomImage source={getImage('ofc_cell_badge_foul')} resizeMode={'stretch'} style={styles.FoulStyle} /> : null}
          <HandRanking rowPoint={topHandPoints} style={styles.TopHandPointContainer} />
          <HandRanking rowPoint={middleHandPoints} style={styles.MiddleHandPointContainer} />
          <HandRanking rowPoint={bottomHandPoints} style={styles.BottomHandPointContainer} />
        </View>
        <View style={styles.RightHandHistoryItemContainer}>
        <View style={styles.DiscardCardsContainer}>
          {discardCards.map((card, index) => (
            <CustomImage key={index} source={getOFPCardImage(card)} style={styles.DiscardCard} />
          ))}
        </View>
      </View>
      </View>
    </View>
  )
}

export const PlayerHand = memo(PlayerHandComponent)
