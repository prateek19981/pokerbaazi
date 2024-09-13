import { CustomFastText, CustomImage, CustomText, CustomTouchableOpacity, CustomView, DoubleDeckerCard, Icon, OverlapCardHolder } from '@components'
import { useStores } from '@models'
import { useFocusEffect, useNavigation } from '@react-navigation/native'

import { colors, useTheme } from '@theme'
import { translate } from '@translate'
import { convertNumberToCommasKLC, Device, groupBy, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { useCallback } from 'react'
import { ScrollView } from 'react-native'
import { PokerGameUtils } from '../../../poker-tables/poker-table-main/utils'

import { makeStyles } from './summary.styles'
import { getImage } from '@assets'

const actionThemeColor = (action: string) => {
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
}) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const navigation = useNavigation()
  const store = useStores()

  const isWinning = winLoss > 0
  const isFolded = Array.isArray(playerCards) ? playerCards.includes('folded') : false

  const getWinType = () => {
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

  const handlePlayerInfo = () => {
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
  sessionData: any
  handData: any
  miniGamesTypeId: any
  tableId: any
  containerStyle?: any
  isSummaryScreen?: boolean
}

export const Summary = observer((props: SummaryProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()

  const { sessionData, handData, miniGamesTypeId, tableId, containerStyle, isSummaryScreen = true } = props
  const { bigBlind, handId, tableCards, tableRitCards, tableRit, isBombPot, doubleBoardCards, isDoubleBoard } = handData
  const summaryData = store.GamingHistoryStore.handsData[handId]?.summaryList || []
  const totalPotAmount = store.GamingHistoryStore.handsData[handId]?.totalPotAmount || 0

  useFocusEffect(
    useCallback(() => {
      trackCustomEventFirebase(TRACK_EVENTS.HAND_SESSION_TABS_CLICKED, store.AuthStore, {
        big_blind: bigBlind,
        list_type: sessionData.gameName || 'tournament',
        game_type: miniGamesTypeId,
        table_id: tableId,
        hand_id: handData.handId,
        tab: 'Summary'
      })
    }, [])
  )

  const userHands = groupBy(summaryData, 'username')
  const ritUsers: Array<ObjectType> = []

  if (tableRit || isDoubleBoard) {
    Object.keys(userHands).forEach((userHand) => {
      const winLossRoundOne = parseFloat(userHands[userHand][0]?.winLoss) || 0
      const winLossRoundTwo = parseFloat(userHands[userHand][1]?.winLoss) || 0

      const pushed: ObjectType = {
        ...userHands[userHand][0],
        winType: userHands[userHand][0]?.winType ? `${userHands[userHand][0]?.winType || ''}, ${userHands[userHand][1]?.winType || ''}` : '',
        winLoss: (winLossRoundOne + winLossRoundTwo).toString()
      }
      ritUsers.push(pushed)
    })
  }

  const summaryDataToRender = (tableRit || isDoubleBoard) ? ritUsers : summaryData

  const renderItem = useCallback(({ item, index }) => {
    const lastItemIndex = summaryDataToRender.length - 1 === index
    return <HandRecord key={index} {...item} bigBlind={bigBlind} lastItem={lastItemIndex} rit={tableRit} />
  }, [])

  const TopContainer = () => (
    <CustomView style={styles.SummaryCardHeader}>
      <CustomText style={styles.SummaryCardTitle}>{isSummaryScreen ? translate('handHistory.boardCards') : translate('handHistory.overview')}</CustomText>
      <OverlapCardHolder
        cards={[tableCards, doubleBoardCards.length ? doubleBoardCards : tableRitCards]}
        style={styles.OverviewHeaderCard}
        cardHeight={30}
        cardWidth={20}
        cardOverlapLeftMargin={18}
        isBoardCard={true}
        isDoubleBoard={doubleBoardCards.length}
      />
    </CustomView>
  )

  const MainContainer = () => (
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
      {summaryDataToRender.map((item: any, index: number) => renderItem({ item, index }))}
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
