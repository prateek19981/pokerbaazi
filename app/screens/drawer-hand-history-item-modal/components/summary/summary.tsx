import { CustomFastText, CustomImage, CustomText, CustomTouchableOpacity, CustomView, DoubleDeckerCard, Icon, OverlapCardHolder } from '@components'
import { useStores } from '@models'
import { useFocusEffect, useNavigation } from '@react-navigation/native'

import { colors, useTheme } from '@theme'
import { translate } from '@translate'
import { convertNumberToCommasKLC, Device, groupBy, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { JSX, useCallback, useRef } from 'react'
import { ScrollView, StyleProp, ViewStyle } from 'react-native'
import { PokerGameUtils } from '../../../poker-tables/poker-table-main/utils'

import { makeStyles } from './summary.styles'
import { CardType, getImage } from '@assets'
import { ThemeColor } from '../../../../screens/poker-tables/poker-table-main/poker-table-main-state.props'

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
  splashPotAmount
}): JSX.Element => {
  const { isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const navigation = useNavigation()
  const store = useStores()

  const isWinning = winLoss > 0
  const isFolded = Array.isArray(playerCards) ? playerCards.includes('folded') : false

  const currentTheme = store.PokerTables.pokerTableSettings.currentTheme
  const { frontCardType, backCardType } = currentTheme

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

  const action = getWinType()
  const { backgroundColor, color, width } = actionThemeColor(action)

  const handlePlayerInfo = (): void => {
    if (Device.isFull) {
      navigation.navigate('DrawerMyCareer', { userId, userName: username, from: 'DrawerHandHistoryItemModalSummary' })
    } else {
      store.AppBannersStore.showBanner(true)
    }
  }

  return (
    <CustomView
      style={[
        lastItem ? styles.CardContainerLastItem : styles.CardContainer,
        rit && { ...styles.RITCard }
      ]}
    >
      <CustomView style={styles.HeaderContainer}>
        <CustomView>
          <CustomView style={styles.ActionSplashContainer}>
            <CustomView style={styles.ActionTextContainer}>
              <CustomText style={styles.ActionText}>{position}</CustomText>
            </CustomView>
            {splashAmount
              ? (
                <CustomView style={styles.SplashTextHeaderContainer}>
                  <CustomFastText style={styles.SplashTextHeader}>{`${megaSplashDropped ? 'MEGA ' : ''}SPLASH`}</CustomFastText>
                </CustomView>
              )
              : (
                <></>
              )}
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
              {convertNumberToCommasKLC(winLoss, true)}
              <CustomText style={[styles.BbInfoText, !isWinning && styles.BbInfoTextLoss]}>
                {bigBlind ? `(${PokerGameUtils.getFormattedGameBalance(winLoss, bigBlind, true)})` : ''}
              </CustomText>
            </CustomText>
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
        {splashAmount
          ? (
            <CustomView style={styles.UserSplashContainer}>
              <CustomView style={styles.UserSplashAmountContainer}>
                <CustomFastText style={styles.SplashAmountValue}>{convertNumberToCommasKLC(splashAmount, true, false)}</CustomFastText>
                <CustomFastText style={styles.SplashAmountLabel}>{`${megaSplashDropped ? 'Mega ' : ''}Splash`}</CustomFastText>
              </CustomView>
              <CustomView style={styles.AddIcon}>
                <Icon
                  color={colors.palette.gre7A7}
                  name={'addition'}
                  size={12}
                />
              </CustomView>

              <CustomView style={styles.UserSplashAmountContainer}>
                <CustomFastText style={styles.SplashAmountValue}>{convertNumberToCommasKLC(splashPotAmount, true, false)}</CustomFastText>
                <CustomFastText style={styles.SplashAmountLabel}>Pot</CustomFastText>
              </CustomView>
            </CustomView>
          )
          : null}
      </CustomView>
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
  const { bigBlind, handId, tableCards, tableRitCards, tableRit2Cards, tableRit, isInteractive, isBombPot, doubleBoardCards, isDoubleBoard } = handData
  const summaryData = store.GamingHistoryStore.handsData[handId]?.summaryList || []
  const totalPotAmount = store.GamingHistoryStore.handsData[handId]?.totalPotAmount || 0

  const currentTheme = store.PokerTables.pokerTableSettings.currentTheme
  const { frontCardType, backCardType } = currentTheme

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
        winType: userHands[userHand][0]?.winType ? `${userHands[userHand][0]?.winType || ''}, ${userHands[userHand][1]?.winType || ''}${userHands[userHand][2]?.winType ? `, ${userHands[userHand][2]?.winType}` : ''}` : '',
        winLoss: (winLossRoundOne + winLossRoundTwo).toString()
      }
      ritUsers.push(pushed)
    })
  }

  const summaryDataToRender = (tableRit || isDoubleBoard) ? ritUsers : summaryData

  const renderItem = useRef(({ item, index }) => {
    const lastItemIndex = summaryDataToRender.length - 1 === index
    return <HandRecord key={index} {...item} bigBlind={bigBlind} lastItem={lastItemIndex} rit={tableRit} />
  }).current

  const TopContainer = (): JSX.Element => (
    <CustomView style={[styles.SummaryCardHeader, tableRit2Cards.length ? styles.TripleBoardCardHeader : null]}>
      <CustomView style={styles.SummaryCard}>
        <CustomText style={styles.SummaryCardTitle}>{isSummaryScreen ? translate('handHistory.boardCards') : translate('handHistory.overview')}</CustomText>
        {isInteractive && (tableRit2Cards.length || tableRitCards.length) && <CustomImage source={getImage(tableRit2Cards.length ? 'rit_plus_one' : 'rit')} style={styles.RitIcon} contentFit={'contain'} />}
      </CustomView>
      <OverlapCardHolder
        cards={[
          tableCards,
          doubleBoardCards.length ? doubleBoardCards : tableRitCards,
          tableRit2Cards.length ? tableRit2Cards : []
        ]}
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
            {convertNumberToCommasKLC(totalPotAmount, true, false)} ({PokerGameUtils.getFormattedGameBalance(totalPotAmount, bigBlind, true)})
          </CustomText>
        </CustomView>
      </CustomView>
      {summaryDataToRender.map((item: ObjectType, index: number) => renderItem({ item, index }))}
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
