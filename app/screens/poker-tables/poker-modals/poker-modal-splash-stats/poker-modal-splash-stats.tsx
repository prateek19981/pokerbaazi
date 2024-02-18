import { CustomFastText, CustomImage, CustomTouchableOpacity, CustomView, GenericErrorLottie, IconHeader, SwipeModal } from '@components'
import { GAME_ID, GameVariantColorPresets, GameVariants, GameVariantsShort, MINI_GAME_TYPE, SPLASH_HAND_SECTION_TABS } from '@constants'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { GameState } from '@services'
import { colors } from '@theme'
import { translate } from '@translate'
import { convertNumberToCommasKLC, FlatList, getGameListType, images, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import React, { forwardRef, memo, Ref, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { ActivityIndicator, View } from 'react-native'
import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'
import { PokerGameUtils } from '../../poker-table-main/utils'
import { styles } from './poker-modal-splash-stats.styles'

interface SplashStatsHeaderProps {
  gameId: number
  smallBlind: number
  bigBlind: number
}

const StatsHeader = (props: SplashStatsHeaderProps) => {
  const { gameId = GAME_ID.HOLD_EM, smallBlind = 1, bigBlind = 1 } = props
  const smallBlindText = convertNumberToCommasKLC(smallBlind, true, false, false, false)
  const bigBlindText = convertNumberToCommasKLC(bigBlind, true, false, false, false)

  return (
    <View style={styles.StatsHeaderContainer}>
      <View style={styles.StatsHeaderInfoContainer}>
        <View style={[styles.StatsHeaderGameTypeTextContainer, GameVariantColorPresets[gameId]]}>
          <CustomFastText style={styles.StatsHeaderGameTypeText}>{GameVariantsShort[gameId].toUpperCase()}</CustomFastText>
        </View>
        <View style={styles.StatsHeaderGameStakeContainer}>
          <CustomImage source={images.image_chip_high} style={styles.StatsHeaderGameStakesIcon} />
          <CustomFastText style={styles.StatsHeaderGameStakes}>{`${smallBlindText}/${bigBlindText}`}</CustomFastText>
        </View>
      </View>
    </View>
  )
}

const ListHeader = () => (
  <View style={styles.ContentListHeader}>
    <CustomView style={styles.ContentItem}>
      <CustomFastText numberOfLines={1} style={styles.ContentListHeaderText}>
        {translate('pokerTable.splashAmount')}
      </CustomFastText>
    </CustomView>
    <CustomView style={styles.ContentItem}>
      <CustomFastText numberOfLines={1} style={styles.ContentListHeaderText}>
        {translate('pokerTable.splashDropCount')}
      </CustomFastText>
    </CustomView>
  </View>
)

const ItemSeparatorComponent = () => <View style={styles.ListSeparator} />

const Loader = () => (
  <View style={styles.LoaderContainer}>
    <ActivityIndicator color={colors.palette.white} size={'large'} />
  </View>
)

const ITEM_HEIGHT = 40

interface SplashStatsResponse {
  dropCount: number
  splashAmount: number
  isMegaSplash: boolean
}

interface SplashStatsData {
  loaded: boolean
  list: SplashStatsResponse[]
  smallBlind: number
  bigBlind: number
  gameId: number
  isStackInBB: boolean
}

const InitialSplashStatsData: SplashStatsData = {
  loaded: false,
  list: [],
  smallBlind: 0,
  bigBlind: 0,
  gameId: 0,
  isStackInBB: false
}

interface PokerModalSplashStatsProps {
  componentsRef: SharedComponentsRef
}

export interface PokerModalSplashStatsRef {
  show: () => void
  hide: () => void
}

export const PokerModalSplashStats = memo(forwardRef((_: PokerModalSplashStatsProps, ref: Ref<PokerModalSplashStatsRef>) => {
  const store = useStores()
  const navigation = useNavigation()

  const [isVisible, setIsVisible] = useState(false)
  const [statsData, setStatsData] = useState<SplashStatsData>(InitialSplashStatsData)

  const gameSplashStatsModalRef = useRef<any>(null)
  const isModalOpen = useRef(false)
  const statsDataRef = useRef<SplashStatsData | null>(null)

  const getTourneyType = useRef((gameState: GameState) => {
    if (gameState?.isAllInFold) return 'AOF'
    if (gameState?.isZoomGame) return 'FLASH'
    if (gameState?.isCashGame) return 'CASH'
    return ''
  }).current

  const putData = useRef(() => {
    if (isModalOpen.current && statsDataRef.current) {
      setStatsData(statsDataRef.current)
    }
  }).current

  const getData = useRef(async () => {
    const table = store.PokerTables.activeTable
    if (!table) {
      return
    }

    const gameState = table.c?.gameState

    const payload = {
      tournamentType: getTourneyType(gameState),
      miniGameType: MINI_GAME_TYPE[table.gameId],
      bigBlind: gameState?.gameBigBlind
    }

    const result: SplashStatsResponse[] = await store.SplashHandLeaderboardStore.fetchTableSplashStats(payload)
    if (result) {
      const bigBlind = gameState?.gameBigBlind || 1
      const smallBlind = gameState?.gameSmallBlind || 1
      statsDataRef.current = {
        list: result,
        isStackInBB: table.isStackBB,
        smallBlind,
        bigBlind,
        gameId: table?.gameId,
        loaded: true
      }
    }
    putData()
  }).current

  const show = useRef(() => {
    setIsVisible(true)
    getData()
  }).current

  const hide = useRef(() => {
    gameSplashStatsModalRef.current?.hide()
  }).current

  const onModalHide = useRef(() => {
    setIsVisible(false)
    setStatsData(InitialSplashStatsData)
    isModalOpen.current = false
    statsDataRef.current = null
  }).current

  const onModalShow = useRef(async () => {
    isModalOpen.current = true
    putData()
  }).current

  const handleOnPress = useRef((tabName: string, eventName: string) => {
    navigation.navigate('SplashHandSection', {
      tabName,
      goBackRoute: 'PokerTableMain',
      goBackRouteParams: { openTableIds: null }
    })

    const table = store.PokerTables.activeTable
    if (!table) {
      return
    }
    const gameState = table.c?.gameState
    trackEventCleverTap(eventName, store.AuthStore, {
      list_type: getGameListType(gameState),
      game_type: GameVariants[table?.gameId] || null,
      big_blind: gameState?.gameBigBlind,
    })
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  const getItemLayout = (_: any, index: number) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }

  const renderListItem = ({ item }) => {
    return (
      <View style={styles.ContentListItem}>
        <CustomView style={styles.ContentItem}>
          <CustomImage source={images.image_games_tournament_entry} style={styles.ChipStyle} />
          <CustomFastText numberOfLines={1} style={[styles.ContentListItemText, item.isMegaSplash && styles.ContentListAmount]}>
            {`${statsData.isStackInBB ? '' : '₹'}${PokerGameUtils.getFormattedGameBalance(item.splashAmount, statsData.bigBlind, statsData.isStackInBB, true)}`}
          </CustomFastText>
        </CustomView>
        <CustomView style={styles.ContentItem}>
          <CustomFastText numberOfLines={1} style={[styles.ContentListItemText, styles.ContentListRank]}>
            {item.dropCount}
          </CustomFastText>
        </CustomView>
      </View>
    )
  }

  useImperativeHandle(ref, () => ({ show, hide }))

  const totalSplashCount: string = useMemo(() => {
    if (statsData?.list?.length) {
      const total = statsData.list.reduce((partialSum, a) => partialSum + a.dropCount, 0)
      if (total > 0) {
        return `(${convertNumberToCommasKLC(total, false, true)})`
      }
    }
    return ''
  }, [statsData?.list])

  if (!isVisible) {
    return null
  }

  return (
    <SwipeModal
      ref={gameSplashStatsModalRef}
      tag={'PokerModalSplashStats'}
      onBackdropPress={hide}
      isVisible={true}
      showHeader={false}
      horizontal={true}
      slideDirection={'right'}
      contentContainerStyle={styles.Container}
      animatedContainerStyle={styles.Container}
      modalStyle={styles.Modal}
      onModalHide={onModalHide}
      animationOffset={-150}
      animationInDuration={250}
      animationOutDuration={250}
      renderContent={true}
      onModalShow={onModalShow}
    >
      {!statsData.loaded ? (
        <Loader />
      ) : (
        <View style={styles.StatsContainer}>
          <StatsHeader smallBlind={statsData?.smallBlind || 1} bigBlind={statsData?.bigBlind || 1} gameId={statsData?.gameId} />
          <View style={styles.StatsContainer}>
            <CustomFastText style={styles.StatsHeaderText}>{`Splash Drops in the last 24 hours ${totalSplashCount}`}</CustomFastText>
            <FlatList
              style={styles.FlatList}
              contentContainerStyle={styles.FlatListContentContainer}
              data={statsData.list}
              ListHeaderComponent={ListHeader}
              renderItem={renderListItem}
              keyExtractor={(item, index) => `${item.splashAmount}-${index}`}
              getItemLayout={getItemLayout}
              ItemSeparatorComponent={ItemSeparatorComponent}
              ListEmptyComponent={
                <GenericErrorLottie
                  detail={translate(`emptyStateMessages.noDataAvailableGenericHeading`)}
                  isLottie={false}
                  isImage={false}
                />
              }
            />
          </View>
          <CustomTouchableOpacity onPress={() => handleOnPress(SPLASH_HAND_SECTION_TABS.faqs.name, TRACK_EVENTS.STP_WHAT_IS_SPLASH_CLICKED)} style={styles.HowItWorksContainer}>
            <CustomFastText style={styles.HowItWorksText}>What is Splash The Pot ?</CustomFastText>
            <IconHeader icon={'header-back'} color={colors.palette.white} size={16} style={styles.RedirectionIcon} />
          </CustomTouchableOpacity>
          <CustomTouchableOpacity onPress={() => handleOnPress(SPLASH_HAND_SECTION_TABS.splashWinners.name, TRACK_EVENTS.STP_VIEW_ALL_CLICKED)} style={styles.SplashStatsButton}>
            <CustomFastText style={styles.SplashStatsButtonText}>View All Splashes</CustomFastText>
          </CustomTouchableOpacity>
        </View>
      )}
    </SwipeModal>
  )
}))
