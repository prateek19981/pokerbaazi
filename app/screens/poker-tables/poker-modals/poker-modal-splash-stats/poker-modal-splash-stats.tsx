import { getImage, Lotties } from '@assets'
import { SwipeModalRef } from '@baazi-games/rn-components-swipe-modal'
import {
  AnimatedNumber,
  CustomFastText,
  CustomFlatList,
  CustomImage,
  CustomImageBackground,
  CustomLottieView,
  CustomTouchableOpacity,
  CustomView,
  GenericErrorLottie,
  IconHeader,
  IListItemLayout,
  LoadProgressV2,
  SwipeModal
} from '@components'
import { GAME_ID, GameVariantColorPresets, GameVariants, GameVariantsShort, MINI_GAME_TYPE, SPLASH_HAND_SECTION_TABS } from '@constants'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { GameState } from '@services'
import { colors } from '@theme'
import { translate } from '@translate'
import { convertNumberToCommasKLC, getGameListType, getStakeType, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import React, { FC, forwardRef, JSX, memo, Ref, useImperativeHandle, useRef, useState } from 'react'
import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'
import { PokerGameUtils } from '../../poker-table-main/utils'
import { styles } from './poker-modal-splash-stats.styles'

const ITEM_HEIGHT = 40

interface SplashStatsList {
  dropCount: number
  splashAmount: number
  isMegaSplash: boolean
}

interface SplashStatsData {
  loaded: boolean
  list: SplashStatsList[]
  splashPool: number
  smallBlind: number
  bigBlind: number
  gameId: number
  isStackInBB: boolean
}

interface SplashPoolContributors {
  splashCredit: number
}

interface SplashStatsResponse {
  list: SplashStatsList[]
  splashPoolContributors: SplashPoolContributors
}

interface SplashStatsHeaderProps {
  gameId: number
  smallBlind: number
  bigBlind: number
}

interface ListHeaderProps {
  statsData: SplashStatsData
}

const StatsHeader: FC<SplashStatsHeaderProps> = (props) => {
  const store = useStores()
  const { gameId = GAME_ID.HOLD_EM, smallBlind = 1, bigBlind = 1 } = props

  const smallBlindText = convertNumberToCommasKLC(smallBlind, true, false, false, false)
  const bigBlindText = convertNumberToCommasKLC(bigBlind, true, false, false, false)

  const stake = `${smallBlindText}/${bigBlindText}`
  const stakeType = getStakeType(`${stake}`.toLowerCase())
  const showPromotionalBanner = store.AppStaticConfigStore.splashThePotConfig?.splashPromotionBannerStakes?.[bigBlind]

  return (
    <CustomView style={[styles.StatsHeaderContainer, showPromotionalBanner ? styles.StatsDarkHeader : {}]}>
      <CustomView style={styles.SplashHeaderTextContainer}>
        <CustomView style={styles.SplashHeadingContainer}>
          <CustomImage source={getImage('splash_stats_icon')} contentFit={'contain'} style={styles.SplashIcon} />
          <CustomFastText style={styles.SplashDropsHeading}>Splash Drops</CustomFastText>
        </CustomView>
        <CustomView style={styles.SplashTimeInfoContainer}>
          <CustomView style={styles.SplashTimeBlinkerContainer}>
            <CustomView style={styles.SplashTimeBlinker} />
          </CustomView>
          <CustomFastText style={styles.SplashTime}>Last 24 hours</CustomFastText>
        </CustomView>
      </CustomView>
      <CustomView style={styles.SplashHeaderDivider} />
      <CustomView style={styles.StatsHeaderInfoContainer}>
        <CustomView style={[styles.StatsHeaderGameTypeTextContainer, GameVariantColorPresets[gameId]]}>
          <CustomFastText style={styles.StatsHeaderGameTypeText}>{GameVariantsShort[gameId].toUpperCase()}</CustomFastText>
        </CustomView>
        <CustomView style={styles.StatsHeaderGameStakeContainer}>
          <CustomImage source={getImage('image_games_chip')} style={styles.StatsHeaderGameStakesIcon} />
          <CustomFastText style={styles.StatsHeaderGameStakes}>{`${stake}${stakeType ? `, ${stakeType}` : ''}`}</CustomFastText>
        </CustomView>
      </CustomView>
      {showPromotionalBanner
        ? (
          <CustomLottieView style={styles.LottieAnimation} source={Lotties.SplashPot10thAnniversary} autoPlay={true} />
        )
        : null}
    </CustomView>
  )
}

const getTotalDrops = (splashStatsLists: SplashStatsList[]): { dropCount: number; dropAmount: number } => {
  let dropCount = 0
  let dropAmount = 0
  if (splashStatsLists?.length) {
    splashStatsLists.forEach((item: SplashStatsList) => {
      dropCount += item.dropCount
      dropAmount += item.dropCount * item.splashAmount
    })
  }
  return { dropCount, dropAmount }
}

const ListHeader: FC<ListHeaderProps> = (props) => {
  const { statsData } = props

  const { dropCount, dropAmount } = getTotalDrops(statsData?.list)

  return (
    <CustomView style={styles.ContentListHeader}>
      <CustomView style={styles.ContentListLeftColumn}>
        <CustomFastText numberOfLines={1} style={styles.ContentListHeaderText}>
          {translate('pokerTable.totalDrop')}
        </CustomFastText>
        <CustomFastText numberOfLines={1} style={styles.ContentListHeaderAmount}>
          {`${statsData.isStackInBB ? '' : '₹'}${PokerGameUtils.getFormattedGameBalance(dropAmount, statsData.bigBlind, statsData.isStackInBB, true, false)}`}
        </CustomFastText>
      </CustomView>
      <CustomView style={styles.ContentListRightColumn}>
        <CustomFastText numberOfLines={1} style={styles.ContentListHeaderText}>
          {translate('pokerTable.splashDropCount')}
        </CustomFastText>
        <CustomFastText numberOfLines={1} style={[styles.ContentListHeaderAmount, styles.ContentListHeaderDropCount]}>
          {dropCount}
        </CustomFastText>
      </CustomView>
    </CustomView>
  )
}

const ItemSeparatorComponent: FC = () => <CustomView style={styles.ListSeparator} />

const Loader: FC = () => (
  <CustomView style={styles.LoaderContainer}>
    <LoadProgressV2 isForceDark={true} />
  </CustomView>
)

const InitialSplashStatsData: SplashStatsData = {
  loaded: false,
  list: [],
  splashPool: 0,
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

interface ISplashPoolAmountProps {
  statsData: SplashStatsData
}

const SplashPoolAmount: FC<ISplashPoolAmountProps> = (props) => {
  const { statsData } = props
  const { splashPool, bigBlind, isStackInBB } = statsData
  const splashPoolChars: string[] = PokerGameUtils.getFormattedGameBalance(splashPool, bigBlind, isStackInBB, true, false).split('')

  return (
    <CustomView style={styles.SplashPoolAmountContainer}>
      <CustomFastText style={styles.SplashPoolAmount}>{isStackInBB ? '' : '₹ '}</CustomFastText>
      {splashPoolChars.map((char: string, index: number) => (
        <AnimatedNumber
          value={`${char}`}
          numberStyle={styles.SplashPoolAmount}
          key={`splash-pool-char-${char}-index-${index}`}
        />
      ))}
    </CustomView>
  )
}

export const PokerModalSplashStats = memo(forwardRef((_props: PokerModalSplashStatsProps, ref: Ref<PokerModalSplashStatsRef>) => {
  const store = useStores()
  const navigation = useNavigation()

  const [isVisible, setIsVisible] = useState(false)
  const [statsData, setStatsData] = useState<SplashStatsData>(InitialSplashStatsData)

  const gameSplashStatsModalRef = useRef<SwipeModalRef>(null)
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

    const result: SplashStatsResponse = await store.SplashHandLeaderboardStore.fetchTableSplashStats(payload)
    if (result) {
      const bigBlind = gameState?.gameBigBlind || 1
      const smallBlind = gameState?.gameSmallBlind || 1
      const splashPool = Object.values(result.splashPoolContributors || []).reduce((poolSum, item) => poolSum + item, 0)

      statsDataRef.current = {
        list: result.list,
        splashPool,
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
      big_blind: gameState?.gameBigBlind
    })
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  const getItemLayout = (_item: ArrayLike<SplashStatsList> | null | undefined, index: number): IListItemLayout => ({
    length: ITEM_HEIGHT,
    offset: ITEM_HEIGHT * index,
    index
  })

  const renderListItem = ({ item, index }): JSX.Element => (
    <CustomView style={[styles.ContentListItem, index === 0 && styles.FirstListItem]}>
      <CustomView style={[styles.ContentItem, styles.ContentListLeftColumn]}>
        <CustomFastText numberOfLines={1} style={styles.ContentListItemText}>
          {`${statsData.isStackInBB ? '' : '₹'}${PokerGameUtils.getFormattedGameBalance(item.splashAmount, statsData.bigBlind, statsData.isStackInBB, true, false)}`}
        </CustomFastText>
        {item.isMegaSplash
          ? (
            <CustomView style={styles.MegaSplashTextContainer}>
              <CustomFastText style={styles.MegaSplashText}>Mega Splash</CustomFastText>
            </CustomView>
          )
          : null}
      </CustomView>
      <CustomView style={[styles.ContentItem, styles.ContentListRightColumn]}>
        <CustomFastText numberOfLines={1} style={[styles.ContentListItemText, styles.ContentListItemCount]}>
          {item.dropCount}
        </CustomFastText>
      </CustomView>
    </CustomView>
  )

  useImperativeHandle(ref, () => ({ show, hide }))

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
      {!statsData.loaded
        ? (
          <Loader />
        )
        : (
          <CustomView style={styles.StatsContainer}>
            <StatsHeader smallBlind={statsData?.smallBlind || 1} bigBlind={statsData?.bigBlind || 1} gameId={statsData?.gameId} />
            <CustomView style={styles.StatsListContainer}>
              {statsData.splashPool
                ? (
                  <CustomImageBackground style={styles.SplashPoolContainer} contentFit={'contain'} source={getImage('splash_pool_icon')}>
                    <SplashPoolAmount statsData={statsData} />
                  </CustomImageBackground>
                )
                : null}
              <CustomFlatList
                contentContainerStyle={styles.FlatListContentContainer}
                data={statsData.list}
                ListHeaderComponent={() => <ListHeader statsData={statsData} />}
                renderItem={renderListItem}
                keyExtractor={(item: SplashStatsList, index: number) => `${item.splashAmount}-${index}`}
                getItemLayout={getItemLayout}
                ItemSeparatorComponent={ItemSeparatorComponent}
                ListEmptyComponent={
                  <GenericErrorLottie
                    detail={translate('emptyStateMessages.noDataAvailableGenericHeading')}
                    isLottie={false}
                    isImage={false}
                  />
                }
              />
            </CustomView>
            <CustomTouchableOpacity
              onPress={() => handleOnPress(SPLASH_HAND_SECTION_TABS.faqs.name, TRACK_EVENTS.STP_WHAT_IS_SPLASH_CLICKED)}
              style={styles.HowItWorksContainer}
            >
              <CustomFastText style={styles.HowItWorksText}>What is Splash The Pot ?</CustomFastText>
              <IconHeader icon={'header-back'} color={colors.palette.white} size={22} style={styles.RedirectionIcon} />
            </CustomTouchableOpacity>
            <CustomTouchableOpacity
              onPress={() => handleOnPress(SPLASH_HAND_SECTION_TABS.splashWinners.name, TRACK_EVENTS.STP_VIEW_ALL_CLICKED)}
              style={styles.SplashStatsButton}
            >
              <CustomFastText style={styles.SplashStatsButtonText}>View All Splashes</CustomFastText>
            </CustomTouchableOpacity>
          </CustomView>
        )}
    </SwipeModal>
  )
}))
