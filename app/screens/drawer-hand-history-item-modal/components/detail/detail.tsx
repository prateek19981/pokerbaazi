import {
  CustomFastText,
  CustomFlatList,
  CustomImage,
  CustomText,
  CustomTouchableOpacity,
  CustomView,
  DoubleDeckerCard,
  FilterComponent, FilterOptions,
  OverlapCardHolder
} from '@components'
import { HAND_INFO_FILTER_OPTIONS } from '@constants'
import { useStores } from '@models'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { colors, useTheme } from '@theme'
import { convertNumberToCommasKLC, Device, FlatList, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { JSX, useCallback, useMemo, useRef, useState } from 'react'
import { PokerGameUtils } from '../../../poker-tables/poker-table-main/utils'
import { Summary } from '../summary/summary'

import { makeStyles } from './detail.styles'
import { ThemeColor } from '../../../poker-tables/poker-table-main/poker-table-main-state.props'
import { CardType, getImage } from '@assets'
import { EVCashoutTag } from '../../../drawer-hand-history-session/components'

const actionThemeColor = (action: string): ThemeColor => {
  switch (action) {
    case 'CALL':
      return { backgroundColor: colors.palette.green4E, color: colors.palette.white }
    case 'RAISE':
      return { backgroundColor: colors.palette.orangeC2, color: colors.palette.white }
    case 'FOLD':
      return { backgroundColor: colors.palette.green366, color: colors.palette.white }
    case 'ALLIN':
      return { backgroundColor: colors.palette.redA9, color: colors.palette.white }
    case 'CHECK':
      return { backgroundColor: colors.palette.green4E, color: colors.palette.white }
    case 'SB':
      return { backgroundColor: colors.palette.blueEC9, color: colors.palette.white }
    case 'BB':
      return { backgroundColor: colors.palette.blueEC9, color: colors.palette.white }
    case 'STRADDLE':
      return { backgroundColor: colors.palette.blueEC9, color: colors.palette.white }
    default:
      return { backgroundColor: colors.palette.grey777, color: colors.palette.white }
  }
}

const DetailRow = (props): JSX.Element => {
  const { isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const navigation = useNavigation()

  const { action, bet, position, username, userId, bigBlind, isLastItem, evUsed } = props

  const actionText = action?.length < 3 ? action : action?.charAt(0)?.toUpperCase() + action?.slice(1)?.toLowerCase()

  const { backgroundColor, color } = actionThemeColor(action)

  const handlePress = (): void => {
    if (Device.isFull) {
      navigation.navigate('DrawerMyCareer', { userId, userName: username, from: 'DrawerHandHistoryItemModalDetail' })
    } else {
      store.AppBannersStore.showBanner(true)
    }
  }

  return (
    <CustomView style={[styles.DetailRowContainer, isLastItem && styles.DetailRowLastItem]}>
      <CustomView style={styles.UsernamePositionContainer}>
        <CustomView style={styles.PositionAndEVTagContainer}>
          <CustomView style={styles.ActionTextContainer}>
            <CustomText style={styles.ActionText}>{position}</CustomText>
          </CustomView>
          {evUsed ? <EVCashoutTag /> : null }
        </CustomView>
        <CustomTouchableOpacity disabled={!(userId && username)} onPress={handlePress}>
          <CustomText style={styles.UsernameText} numberOfLines={1}>
            {username}
          </CustomText>
        </CustomTouchableOpacity>
      </CustomView>
      <CustomView style={styles.UserActionBetContainer}>
        <CustomView style={[styles.UserActionTextContainer, { backgroundColor }]}>
          <CustomText style={[styles.UserActionText, { color }]}>{actionText?.replace('Allin', 'All In')}</CustomText>
        </CustomView>
        {bet && Number(bet) > 0
          ? (
            <CustomText style={styles.ChipText}>
              {convertNumberToCommasKLC(bet, true)} {bigBlind ? `(${PokerGameUtils.getFormattedGameBalance(bet, bigBlind, true)})` : ''}
            </CustomText>
          )
          : null}
      </CustomView>
    </CustomView>
  )
}

const DetailItem = (props): JSX.Element => {
  const { isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()

  const tableThemeSettings = store.PokerTables.pokerTableSettings.tableThemeSettings
  const { frontCardType, backCardType } = tableThemeSettings

  const { type, tableCards, usersAction, isLastActionRound, bigBlind, handData, splashData } = props

  const { splashAmount, megaSplashDropped, isBombPot, bombAnte, isInteractive, tableRitCards, tableRit2Cards, doubleBoardCards } = handData
  const filteredTableCards = tableCards.filter((card) => card !== 'folded')

  const HeaderComponent = (): JSX.Element => (
    <CustomView style={styles.ItemHeaderContainer}>
      <CustomView style={styles.ItemHeader}>
        <CustomText style={styles.ItemHeaderText}>{type}</CustomText>
        {isInteractive && isLastActionRound && (tableRit2Cards.length || tableRitCards.length) && (
          <CustomImage source={getImage(tableRit2Cards.length ? 'rit_plus_one' : 'rit')} style={styles.RitIcon} contentFit={'contain'} />
        )}
      </CustomView>
      {tableCards.length && type !== 'Pre-Flop'
        ? (
          <OverlapCardHolder
            cards={[filteredTableCards, doubleBoardCards.slice(0, filteredTableCards.length)]}
            style={styles.OverLapCardContainer}
            cardHeight={30}
            cardWidth={20}
            cardOverlapLeftMargin={18}
            isBoardCard={true}
            noCardVisible={false}
            isDoubleBoard={doubleBoardCards.length}
            frontCardType={frontCardType}
            backCardType={backCardType}
          />
        )
        : splashAmount || isBombPot
          ? (
            <CustomView>
              <CustomView style={styles.PreflopHeaderContainer}>
                {splashAmount
                  ? (
                    <CustomView style={styles.SplashDetailHeaderContainer}>
                      <CustomFastText style={styles.SplashType}>{`${megaSplashDropped ? 'MEGA ' : ''}SPLASH`}</CustomFastText>
                      <CustomFastText style={styles.SplashAmount}>{convertNumberToCommasKLC(splashAmount, false, true)}</CustomFastText>
                    </CustomView>
                  )
                  : null}
                {isBombPot
                  ? (
                    <CustomView style={styles.SplashDetailHeaderContainer}>
                      <CustomFastText style={styles.SplashType}>BOMB POT</CustomFastText>
                      <CustomFastText style={styles.SplashAmount}>{`${bombAnte / bigBlind}BB Ante`}</CustomFastText>
                    </CustomView>
                  )
                  : null}
              </CustomView>
              {splashData?.sharedAmount ? <CustomFastText style ={styles.SharedBonusText}>{`${convertNumberToCommasKLC(splashData.sharedAmount ?? 0, true, false, false)} Splash divided among ${splashData.numberOfPlayers} players`}</CustomFastText> : null}
            </CustomView>
          )
          : (
            <></>
          )}
    </CustomView>
  )

  const MainComponent = (): JSX.Element => (
    <>
      {usersAction.length
        ? <CustomView style={styles.ItemBodyContainer}>
          {usersAction?.map((item, index) => (
            <DetailRow key={index} isLastItem={usersAction?.length - 1 === index} {...item} bigBlind={bigBlind} />
          ))}
        </CustomView>
        : null}
    </>
  )

  return (
    <DoubleDeckerCard
      topContainerComponent={<HeaderComponent />}
      mainInfoComponent={<MainComponent />}
      customStyles={styles.DetailCard}
    />
  )
}

interface DetailProps {
  sessionData: {
    gameName: string
  }
  handData: {
    bigBlind: number
    handId: number | string
    tableCards: CardType[]
    tableRitCards: CardType[]
    tableRit2Cards: CardType[]
    isInteractive: boolean
    tableRit: boolean
    isBombPot: boolean
    doubleBoardCards: CardType[]
    isDoubleBoard: boolean
  }
  miniGamesTypeId: number
  tableId: number
}

export const Detail = observer((props: DetailProps) => {
  const { isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()

  const { handData, sessionData, miniGamesTypeId, tableId } = props
  const { bigBlind, handId } = handData

  const { flop, preFlop, river, turn, ante } = store.GamingHistoryStore.handsData[handId]?.detailList || {}
  const summaryData = store.GamingHistoryStore.handsData[handId]?.summaryList || []
  const gameSplashData = store.GamingHistoryStore.handsData[handId]?.gameSplashDetails || {}
  const { evRoundName = null } = summaryData.length > 0 && summaryData[0]

  const flatListRef = useRef<FlatList>(null)
  const [activeFilter, setActiveFilter] = useState('')
  const isScrollTriggeredByFilterClick = useRef<boolean | null>(null)

  const [sections, filters] = useMemo(() => {
    const sectionsArr: Array<ObjectType> = []
    const filtersArr: Array<FilterOptions> = []
    if (preFlop?.usersAction?.length || ante?.usersAction?.length) {
      sectionsArr?.push({ key: 'preFlop', data: preFlop, type: 'Pre-Flop' })
      filtersArr?.push(HAND_INFO_FILTER_OPTIONS.preflop)
    }
    if (flop?.usersAction?.length) {
      sectionsArr?.push({ key: 'flop', data: flop, type: 'Flop' })
      filtersArr?.push(HAND_INFO_FILTER_OPTIONS.flop)
    }
    if (turn?.usersAction?.length) {
      sectionsArr?.push({ key: 'turn', data: turn, type: 'Turn' })
      filtersArr?.push(HAND_INFO_FILTER_OPTIONS.turn)
    }
    if (river?.usersAction?.length) {
      sectionsArr?.push({ key: 'river', data: river, type: 'River' })
      filtersArr?.push(HAND_INFO_FILTER_OPTIONS.river)
    }

    sectionsArr.push({ key: 'overview', data: sessionData, type: 'Community Cards' })
    filtersArr.push(HAND_INFO_FILTER_OPTIONS.overview)
    return [sectionsArr, filtersArr]
  }, [ante?.usersAction?.length, flop, preFlop, river, sessionData, turn])

  useFocusEffect(
    useCallback(() => {
      trackCustomEventFirebase(TRACK_EVENTS.HAND_SESSION_TABS_CLICKED, store.AuthStore, {
        big_blind: bigBlind,
        list_type: sessionData.gameName || 'tournament',
        game_type: miniGamesTypeId,
        table_id: tableId,
        hand_id: handData.handId,
        tab: 'Details'
      })
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])
  )

  const onPressFilter = (filter: string[]): void => {
    const [filterName] = filter
    const index = sections.findIndex((section) => section.key === filterName)
    if (index !== -1 && flatListRef.current) {
      isScrollTriggeredByFilterClick.current = true
      flatListRef?.current?.scrollToIndex({ animated: true, index })
      setActiveFilter(filterName)
      // Resetting the Scroll Trigger once the scroll is done
      setTimeout(() => {
        isScrollTriggeredByFilterClick.current = false
      }, 500)
    }
  }

  const renderItem = useCallback(({ item, index }) => {
    if (item?.key === 'overview') {
      return (
        <Summary
          containerStyle={styles.SummaryCardContainer}
          sessionData={sessionData}
          handData={handData}
          miniGamesTypeId={miniGamesTypeId}
          tableId={tableId}
          isSummaryScreen={false}
        />
      )
    } else {
      return item?.data?.usersAction?.length || item?.key === 'preFlop'
        ? (
          <DetailItem
            handData={handData}
            splashData={gameSplashData}
            type={item.type}
            {...item.data}
            isLastActionRound={index === sections.length - 2}
            bigBlind={bigBlind}
            summaryData={evRoundName === item.type ? summaryData : null}
            store={store}
          />
        )
        : null
    }
  }, [bigBlind, evRoundName, handData, miniGamesTypeId, sections.length, sessionData, summaryData, tableId ])

  const onViewableItemsChanged = useCallback(({ viewableItems }) => {
    if (viewableItems.length > 0 && !isScrollTriggeredByFilterClick.current) {
      const activeItem = viewableItems[0].item
      setActiveFilter(activeItem.key)
    }
  }, [])

  const viewabilityConfig = { itemVisiblePercentThreshold: 100 }
  const viewabilityConfigCallbackPairs = useRef([{ viewabilityConfig, onViewableItemsChanged }])

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const keyExtractor = useRef((item: any) => item?.key).current

  return (
    <CustomView style={styles.SceneContainer}>
      <FilterComponent filterItems={filters} onSelect={onPressFilter} activeFilter={activeFilter} />
      <CustomFlatList
        ref={flatListRef}
        data={sections}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        contentContainerStyle={styles.FullFlex}
        viewabilityConfigCallbackPairs={viewabilityConfigCallbackPairs.current}
        showsVerticalScrollIndicator={false}
      />
    </CustomView>
  )
})
