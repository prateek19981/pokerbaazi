import { observer } from 'mobx-react-lite'
import React, { useEffect, useState, useCallback, useRef, memo } from 'react'
import { View, ViewStyle, StyleProp } from 'react-native'

import { CustomText, Icon, LoadProgress, ScreenHeader, CustomFastText, CustomImage } from '@components'
import { RAISE_A_BUG_NAVIGATION_FROM } from '@constants'
import { useTheme } from '@theme'
import { FlatList, formatDate, DATE_FORMAT } from '@utils'

import { makeStyles } from './ofp-drawer-hand-history-item-modal.styles'
import { getImage } from '@assets'
import { OFCPointsInterface, OFCHandHistoryPlayerDetailsInterface } from '@services'
import { getOFPCardImage } from '../poker-tables/poker-table-view-ofc/modals/modal-hand-history-ofc/components'
import { useStores } from '@models'
import { RaiseABugIngressButton, RaiseABugIngressButtonProps } from '../raise-a-bug/components'

const ITEM_HEIGHT = 250
interface OFPDrawerHandHistoryItemModalProps {
  route: {
    params: {
      sessionHandId: number
      sessionDateTime: string
      playGroupId: number
      pointValue: number
    }
  }
}

interface OFPDrawerHandHistoryItemProps {
  playerDetails: OFCHandHistoryPlayerDetailsInterface
}

interface HandRankingProps {
  rowPoint: OFCPointsInterface
  style: StyleProp<ViewStyle>
}

interface TotalPointsProps {
  totalPoints: OFCPointsInterface
}

const transformOFCPoint = (point: number) => `${point >= 0 ? '+' : ''}${point}`

const BlankPoints: OFCPointsInterface = { totalPoints: 0, royaltyPoints: 0, boardPoints: 0, scoopPoints: 0 }

export const OFPDrawerHandHistoryItem = observer((props: OFPDrawerHandHistoryItemProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { playerDetails } = props

  const {
    userName = '',
    discardCards = [],
    bottomHand = [],
    middleHand = [],
    topHand = [],
    bottomHandPoints = BlankPoints,
    middleHandPoints = BlankPoints,
    topHandPoints = BlankPoints,
    totalPoints = BlankPoints,
    isFoul = false,
    isFantasy = false
  } = playerDetails || {}

  const isWinning = +totalPoints.totalPoints > 0

  const TotalPoints = useCallback(
    (props: TotalPointsProps) => {
      const { totalPoints } = props
      const scoopText = totalPoints.scoopPoints !== 0 ? `(${'Scoop'}${transformOFCPoint(totalPoints.scoopPoints)})` : ''
      const totalPointsText = `${transformOFCPoint(totalPoints.totalPoints)} (${transformOFCPoint(
        totalPoints.royaltyPoints
      )}) (${transformOFCPoint(totalPoints.boardPoints)}) ${scoopText}`
      return <CustomFastText style={[styles.TotalPoints, totalPoints.totalPoints < 0 && styles.LossText]}>{totalPointsText}</CustomFastText>
    },
    [props]
  )

  const HandRanking = useCallback(
    (props: HandRankingProps) => {
      const { rowPoint, style } = props
      const pointText = `${transformOFCPoint(rowPoint.totalPoints)} (${transformOFCPoint(rowPoint.royaltyPoints)}) (${transformOFCPoint(
        rowPoint.boardPoints
      )})`
      return <CustomFastText style={[styles.HandPointText, style]}>{pointText}</CustomFastText>
    },
    [props]
  )

  return (
    <>
      <View style={styles.DividerContainer}>
        <View style={styles.DashedDivider}/>
      </View>
      <View style={styles.JustifyContent}>
        <CustomFastText style={styles.Username}>{userName}</CustomFastText>
        <View style={styles.Row}>
          <View style={[styles.ProfitLossIconPadding, isWinning ? styles.ProfitAmountColor : styles.LossAmountColor]}>
            <Icon
              name={isWinning ? 'profit' : 'loss'}
              color={isWinning ? colors.palette.green04A : colors.palette.redA00}
              style={styles.DataItemIcon}
            />
          </View>
          <View>
            <CustomFastText style={[styles.DataItemValue, { color: isWinning ? colors.palette.green04A : colors.palette.redA00 }]}>
              {isWinning ? '+' + totalPoints.totalPoints : totalPoints.totalPoints}
            </CustomFastText>
            <CustomFastText style={styles.DataItemLabel}>Profit/Loss</CustomFastText>
          </View>
        </View>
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
          <TotalPoints totalPoints={totalPoints} />
          {isFantasy ? <CustomImage source={getImage('image_fantasy_badge_hand_history')} style={styles.FantasyBadge} /> : null}
          {isFoul ? <CustomImage source={getImage('ofc_cell_badge_foul')} contentFit={'fill'} style={styles.FoulStyle} /> : null}
          <HandRanking rowPoint={topHandPoints} style={styles.TopHandPointContainer} />
          <HandRanking rowPoint={middleHandPoints} style={styles.MiddleHandPointContainer} />
          <HandRanking rowPoint={bottomHandPoints} style={styles.BottomHandPointContainer} />
        </View>
        <View>
          <View style={styles.DiscardCardsContainer}>
            {discardCards.map((card, index) => (
              <CustomImage key={index} source={getOFPCardImage(card)} style={styles.DiscardCard} />
            ))}
          </View>
          <CustomFastText style={styles.CardInfoDescText}>Discarded</CustomFastText>
        </View>
      </View>
    </>
  )
})

const OFPDrawerHandHistoryItemModalComponent = observer((props: OFPDrawerHandHistoryItemModalProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()

  const [isLoading, setLoading] = useState(true)
  const { sessionHandId, sessionDateTime, playGroupId, pointValue } = props?.route?.params || {}
  const { handsData } = store.GamingHistoryStore
  const { playerDetails } = handsData?.[playGroupId] || {}

  useEffect(() => {
    (async () => {
      setLoading(true)
      await store.GamingHistoryStore.getOFPHandHistoryDetail(playGroupId)
      setLoading(false)
    })()
  }, [playGroupId])

  const renderItem = useCallback(({ item }) => <OFPDrawerHandHistoryItem playerDetails={item} />, [playerDetails])

  const getItemLayout = useRef((data, index) => ({ length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index })).current

  const HeaderComponent = useCallback(() => (
    <View style={styles.ItemHeader}>
      <CustomText style={styles.ItemLeftText}>
        Hand ID: <CustomText style={styles.HandIdText}>{sessionHandId}</CustomText>
      </CustomText>
      <View style={styles.TimeContainer}>
        <CustomFastText style={styles.ItemRightText}>{`${formatDate(sessionDateTime, DATE_FORMAT.DD_MMM_H_MM_A)}`}</CustomFastText>
      </View>
    </View>
  ), [])

  const handInfo: RaiseABugIngressButtonProps['handInfo'] = {
    pointValue,
    gameInfo: {
      isAllInFold: false,
      isCashGame: false,
      isFreeRollTourney: false,
      isOfc: true,
      isPracticeGame: false,
      isPrivateTable: false,
      isSng: false,
      isTournament: false,
      isZoomGame: false
    },
    handId: sessionHandId || '',
    tableId: handsData?.[playGroupId]?.tableId || ''
  }

  const playerDetailsForReporting = playerDetails?.map(item => ({ username: item.userName })) || []

  const RightComponent = (
    <RaiseABugIngressButton
      handInfo={handInfo}
      variant={RAISE_A_BUG_NAVIGATION_FROM.HAND_HISTORY}
      playerDetails={playerDetailsForReporting}
    />
  )
  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Hand Info'} rightComponent={RightComponent} />
      <View style={styles.ItemContainer}>
        <FlatList
          data={playerDetails}
          renderItem={renderItem}
          ListHeaderComponent={HeaderComponent}
          keyExtractor={(item, index) => `${index}`}
          getItemLayout={getItemLayout}
          contentContainerStyle={styles.ContentContainerStyle}
          showsVerticalScrollIndicator={false}
        />
        {isLoading ? <LoadProgress visible={true} absoluteCenter={true} /> : null}
      </View>
    </View>
  )
})

export const OFPDrawerHandHistoryItemModal = memo(OFPDrawerHandHistoryItemModalComponent)
