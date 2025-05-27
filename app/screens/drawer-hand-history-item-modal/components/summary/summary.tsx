import {
  CustomFastText,
  CustomImage,
  CustomText,
  CustomTouchableOpacity,
  CustomView,
  DoubleDeckerCard,
  OverlapCardHolder
} from '@components'
import { useStores } from '@models'
import { useFocusEffect, useNavigation } from '@react-navigation/native'

import { colors, useTheme } from '@theme'
import { translate } from '@translate'
import { convertNumberToCommasKLC, Device, groupBy, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { JSX, Ref, useCallback } from 'react'
import { ImageStyle, ScrollView, StyleProp, TextStyle, ViewStyle } from 'react-native'
import { PokerGameUtils } from '../../../poker-tables/poker-table-main/utils'

import { makeStyles } from './summary.styles'
import { CardType, SVGS, getImage } from '@assets'
import { ThemeColor } from '../../../../screens/poker-tables/poker-table-main/poker-table-main-state.props'
import { EVCashoutTag } from '../../../drawer-hand-history-session/components'
import Animated, {
  measure,
  runOnUI,
  useAnimatedRef,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withTiming
} from 'react-native-reanimated'

const actionThemeColor = (action: string): ThemeColor => {
  switch (action) {
    case 'Fold':
    case 'FOLD':
      return { backgroundColor: colors.palette.green366, color: colors.palette.white, width: 48 }
    case 'Muck':
      return { backgroundColor: colors.palette.orangeC2, color: colors.palette.white, width: 48 }
    default:
      return { color: colors.palette.orange }
  }
}

interface PotDetailsComponentInterface {
  potDetailsListRef: Ref<Animated.View>
  styles: { [key: string]: ImageStyle | ViewStyle | TextStyle }
  splashAmount: number
  splashSharedAmount: number
  splashContestedAmount: number
  totalSplash: number
  evChopDetails: {
    equityPotDetails: {
      potAmount: number
      equityPercentage: number
      evAmountWon: number
    }[]
    isAvailed?: boolean
  }
  bigBlind: number
}

const PotDetailsComponent = ({
  potDetailsListRef,
  styles,
  splashAmount,
  totalSplash,
  evChopDetails,
  bigBlind,
  splashSharedAmount,
  splashContestedAmount
}: PotDetailsComponentInterface): JSX.Element => {

  const remainingAmount = (totalSplash || 0) - (splashSharedAmount || 0)
  return (
    <Animated.View style={styles.PotDetailsContainer} ref={potDetailsListRef}>
      {evChopDetails?.equityPotDetails?.map((potItem, potIndex: number) => {
        const isMainPot = potIndex === 0
        const evTotalAmount = potItem?.potAmount + (isMainPot && splashContestedAmount ? splashContestedAmount : 0)
        const winningAmount = potItem?.evAmountWon + (isMainPot && evChopDetails?.isAvailed ? splashAmount : 0)

        return (
          <CustomView
            key={potIndex}
            style={[
              styles.PotDetailsRowContainer,
              potIndex !== evChopDetails?.equityPotDetails?.length - 1 ? styles.PotDetailsRowBottomBorder : {}
            ]}
          >
            <CustomView style={styles.PotDetailsRow}>
              <CustomView style={styles.PotDetailsRowContent}>
                <CustomFastText
                  style={styles.EVStatsText}
                >{`Pot ${potIndex + 1} : ${convertNumberToCommasKLC(evTotalAmount, true, false, false)} `}</CustomFastText>
                <CustomView style={styles.EVStatsDivider} />
                <CustomFastText style={styles.EVStatsText}>Equity: </CustomFastText>
                <CustomFastText style={styles.EVStatsText}>{Number(potItem?.equityPercentage).toFixed(2)}%</CustomFastText>
              </CustomView>
              <CustomFastText
                style={styles.EVPotAmountText}
              >{`${convertNumberToCommasKLC(winningAmount, true, false, false)}(${PokerGameUtils.getFormattedGameBalance(winningAmount, bigBlind, true)})`}</CustomFastText>
            </CustomView>
            {totalSplash > 0 && potIndex === 0
              ? (
                <CustomFastText
                  style={styles.EVStatsText}
                >{`(Includes a Splash of ${convertNumberToCommasKLC(remainingAmount, true, false, false)})`}</CustomFastText>
              )
              : null}
          </CustomView>
        )
      })}
    </Animated.View>
  )

}

const HandRecord = ({
  playerCards,
  position,
  username,
  userId,
  winLoss,
  winType,
  isMuckEnabled,
  rit = false,
  lastItem = false,
  bigBlind,
  splashAmount,
  megaSplashDropped,
  splashDropped,
  isSummaryScreen,
  evChopDetails,
  totalSplash,
  splashContestedAmount,
  splashSharedAmount
}): JSX.Element => {
  const { isDark } = useTheme()
  const potDetailsOpen = useSharedValue<boolean>(false)
  const dropDownButtonAnimatedValue = useDerivedValue(() => (potDetailsOpen.value ? withTiming(1) : withTiming(0)))

  const potDetailsAnimatedHeight = useSharedValue<number>(0)
  const potDetailsListRef = useAnimatedRef<Animated.View>()
  const styles = makeStyles(colors, isDark)

  const navigation = useNavigation()
  const store = useStores()

  const isWinning = winLoss > 0
  const isFolded = Array.isArray(playerCards) ? playerCards.includes('folded') : false

  const tableThemeSettings = store.PokerTables.pokerTableSettings.tableThemeSettings
  const { frontCardType, backCardType } = tableThemeSettings

  const getWinType = (): string => {
    if (winType) {
      return winType && isFolded && isMuckEnabled ? 'Muck' : winType
    } else {
      if (+winLoss < 0 && !isFolded) {
        return 'Fold'
      } else {
        return +winLoss > 0 ? '' : isFolded ? 'Fold' : isMuckEnabled ? 'Muck' : ''
      }
    }
  }

  const action: string = getWinType()
  const { backgroundColor, color, width } = actionThemeColor(action)
  const hitSlop = { top: 10, bottom: 10, left: 10, right: 10 }

  const dropDownButtonAnimatedStyles = useAnimatedStyle(() => ({
    transform: [{ rotate: `${dropDownButtonAnimatedValue.value * 180}deg` }]
  }))

  const potDetailsHeightAnimatedStyles = useAnimatedStyle(() => ({
    height: withTiming(potDetailsAnimatedHeight.value),
    overflow: 'hidden'
  }))

  const handlePlayerInfo = (): void => {
    if (Device.isFull) {
      navigation.navigate('DrawerMyCareer', { userId, userName: username, from: 'DrawerHandHistoryItemModalSummary' })
    } else {
      store.AppBannersStore.showBanner(true)
    }
  }

  const onDropDownButtonPress = (): void => {
    if (potDetailsAnimatedHeight.value === 0) {
      runOnUI(() => {
        'worklet'
        potDetailsAnimatedHeight.value = withTiming(measure(potDetailsListRef)!.height * 1.07)
      })()
    } else {
      potDetailsAnimatedHeight.value = withTiming(0)
    }
    potDetailsOpen.value = !potDetailsOpen.value
  }

  const winningAmount =
    evChopDetails?.is_availed
      ? splashDropped
        ? splashAmount + (evChopDetails.amount_won || 0)
        : evChopDetails.amount_won
      : winLoss

  return (
    <CustomView style={[lastItem ? styles.CardContainerLastItem : styles.CardContainer, rit && { ...styles.RITCard }]}>
      <CustomView style={styles.HeaderContainer}>
        <CustomView>
          <CustomView style={styles.ActionSplashContainer}>
            <CustomView style={styles.ActionTextContainer}>
              <CustomText style={styles.ActionText}>{position}</CustomText>
            </CustomView>
            {splashContestedAmount
              ? (
                <CustomView>
                  <CustomFastText style={styles.SplashTextHeader}>{`${megaSplashDropped ? 'MEGA ' : ''}SPLASH`}</CustomFastText>
                </CustomView>
              )
              : (
                <></>
              )}
            {evChopDetails?.isAvailed ? <EVCashoutTag /> : null}
          </CustomView>
          <CustomTouchableOpacity disabled={!(userId && username)} onPress={handlePlayerInfo}>
            <CustomText style={styles.HeaderText}>{username}</CustomText>
          </CustomTouchableOpacity>
        </CustomView>
        <CustomView style={styles.AmountWinContainer}>
          <CustomView style={[styles.PositionTextContainer, { width, backgroundColor }]}>
            <CustomText style={[styles.PositionText, { color }]}>{action}</CustomText>
          </CustomView>
          <CustomView style={styles.AmountTextContainer}>
            <CustomText style={[styles.AmountText, !isWinning && styles.AmountTextLoss]}>
              {convertNumberToCommasKLC(winningAmount, true)}
              <CustomText style={[styles.BbInfoText, !isWinning && styles.BbInfoTextLoss]}>
                {bigBlind ? `(${PokerGameUtils.getFormattedGameBalance(winningAmount, bigBlind, true)})` : ''}
              </CustomText>
            </CustomText>
            {!isSummaryScreen && evChopDetails?.isAvailed
              ? (
                <CustomTouchableOpacity style={styles.EVPotDetailsDropdownButton} onPress={onDropDownButtonPress} hitSlop={hitSlop}>
                  <Animated.View style={dropDownButtonAnimatedStyles}>
                    <SVGS.ArrowDown />
                  </Animated.View>
                </CustomTouchableOpacity>
              )
              : null}
          </CustomView>
        </CustomView>
      </CustomView>
      <CustomView style={styles.BodyContainer}>
        <OverlapCardHolder
          cards={[playerCards]}
          style={styles.OverviewPlayerCard}
          cardHeight={30}
          cardWidth={20}
          cardOverlapLeftMargin={18}
          isBoardCard={false}
          frontCardType={frontCardType}
          backCardType={backCardType}
        />
        {splashContestedAmount && !evChopDetails?.isAvailed ? (<CustomFastText style={styles.EVStatsText}>{`(Includes a Splash of ${splashContestedAmount ?? 0})`}</CustomFastText>) : null}
      </CustomView>
      {!isSummaryScreen
        ? (
          <Animated.View style={potDetailsHeightAnimatedStyles}>
            <PotDetailsComponent
              splashAmount={splashAmount}
              totalSplash={totalSplash}
              splashContestedAmount={splashContestedAmount}
              splashSharedAmount={splashSharedAmount}
              potDetailsListRef={potDetailsListRef}
              evChopDetails={evChopDetails}
              bigBlind={bigBlind}
              styles={styles}
            />
          </Animated.View>
        )
        : null}
    </CustomView>
  )
}

interface SummaryProps {
  sessionData: {
    gameName: string
  }
  handData: {
    bigBlind: number
    handId: number | string
    tableCards: CardType[]
    tableRitCards: CardType[]
    tableRit2Cards: CardType[]
    tableRit: boolean
    isInteractive: boolean
    isBombPot: boolean
    doubleBoardCards: CardType[]
    isDoubleBoard: boolean
  }
  miniGamesTypeId: number
  tableId: number
  containerStyle?: StyleProp<ViewStyle>
  isSummaryScreen?: boolean
}

export const Summary = observer((props: SummaryProps) => {
  const { isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()

  const { sessionData, handData, miniGamesTypeId, tableId, containerStyle, isSummaryScreen = true } = props
  const {
    bigBlind,
    handId,
    tableCards,
    tableRitCards,
    tableRit2Cards,
    tableRit,
    isInteractive,
    isBombPot,
    doubleBoardCards,
    isDoubleBoard
  } = handData
  const summaryData = store.GamingHistoryStore.handsData[handId]?.summaryList || []
  const totalPotAmount = store.GamingHistoryStore.handsData[handId]?.totalPotAmount || 0
  const tableThemeSettings = store.PokerTables.pokerTableSettings.tableThemeSettings
  const { frontCardType, backCardType } = tableThemeSettings

  useFocusEffect(
    useCallback((): void => {
      trackCustomEventFirebase(TRACK_EVENTS.HAND_SESSION_TABS_CLICKED, store.AuthStore, {
        big_blind: bigBlind,
        list_type: sessionData.gameName || 'tournament',
        game_type: miniGamesTypeId,
        table_id: tableId,
        hand_id: handData.handId,
        tab: 'Summary'
      })
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])
  )

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const userHands: any = groupBy(summaryData, 'username')
  const ritUsers: Array<ObjectType> = []

  if (tableRit || isDoubleBoard) {
    Object.keys(userHands).forEach((userHand) => {
      const winLossRoundOne = parseFloat(userHands[userHand][0]?.winLoss) || 0
      const winLossRoundTwo = parseFloat(userHands[userHand][1]?.winLoss) || 0

      const pushed: ObjectType = {
        ...userHands[userHand][0],
        winType: userHands[userHand][0]?.winType
          ? `${userHands[userHand][0]?.winType || ''}, ${userHands[userHand][1]?.winType || ''}${userHands[userHand][2]?.winType ? `, ${userHands[userHand][2]?.winType}` : ''}`
          : '',
        winLoss: (winLossRoundOne + winLossRoundTwo).toString()
      }
      ritUsers.push(pushed)
    })
  }

  const summaryDataToRender = tableRit || isDoubleBoard ? ritUsers : summaryData

  const renderItem = ({ item, index }): JSX.Element => {
    const lastItemIndex = summaryDataToRender.length - 1 === index
    return (
      <HandRecord key={index} {...item} bigBlind={bigBlind} lastItem={lastItemIndex} rit={tableRit} isSummaryScreen={isSummaryScreen} />
    )
  }

  const TopContainer = (): JSX.Element => (
    <CustomView style={styles.SummaryCardHeader}>
      <CustomView style={styles.SummaryCard}>
        <CustomText style={styles.SummaryCardTitle}>
          {isSummaryScreen ? translate('handHistory.boardCards') : translate('handHistory.overview')}
        </CustomText>
        {isInteractive && (tableRit2Cards.length || tableRitCards.length) && (
          <CustomImage source={getImage(tableRit2Cards.length ? 'rit_plus_one' : 'rit')} style={styles.RitIcon} contentFit={'contain'} />
        )}
      </CustomView>
      <OverlapCardHolder
        cards={[tableCards, doubleBoardCards.length ? doubleBoardCards : tableRitCards, tableRit2Cards.length ? tableRit2Cards : []]}
        style={styles.OverviewHeaderCard}
        cardHeight={30}
        cardWidth={20}
        cardOverlapLeftMargin={18}
        isBoardCard={true}
        isDoubleBoard={doubleBoardCards.length > 0}
        frontCardType={frontCardType}
        backCardType={backCardType}
      />
    </CustomView>
  )

  const MainContainer = (): JSX.Element => (
    <CustomView>
      <CustomView style={styles.TotalPotContainer}>
        <CustomText style={styles.TotalPotText}>Total Pot</CustomText>
        <CustomView style={styles.TotalPotValueContainer}>
          {isBombPot ? <CustomImage source={getImage('bomb_pot_bomb_icon')} contentFit={'contain'} style={styles.BombPotIcon} /> : null}
          <CustomText style={styles.TotalPotValue}>
            {convertNumberToCommasKLC(totalPotAmount, true, false)} (
            {PokerGameUtils.getFormattedGameBalance(totalPotAmount, bigBlind, true)})
          </CustomText>
        </CustomView>
      </CustomView>
      <CustomView>{summaryDataToRender.map((item: ObjectType, index: number) => renderItem({ item, index }))}</CustomView>
    </CustomView>
  )

  const doubleDeckerCardComponent = (
    <DoubleDeckerCard
      topContainerComponent={<TopContainer />}
      mainInfoComponent={<MainContainer />}
      mainInfoStyles={styles.SummaryMainContainer}
    />
  )

  return isSummaryScreen
    ? (
      <ScrollView contentContainerStyle={[styles.FullFlex, containerStyle]} style={styles.Container}>
        {doubleDeckerCardComponent}
      </ScrollView>
    )
    : (
      <>{doubleDeckerCardComponent}</>
    )
})
