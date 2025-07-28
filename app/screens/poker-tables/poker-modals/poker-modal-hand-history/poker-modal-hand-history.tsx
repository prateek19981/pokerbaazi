import { getImage } from '@assets'
import React, {
  forwardRef,
  JSX,
  memo,
  Ref,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState
} from 'react'
import { View } from 'react-native'
import { CustomFastText, CustomImage, CustomTouchableOpacity, GenericErrorLottie, LoadProgressV2, SwipeModal } from '@components'
import { GameVariantColorPresets, GameVariants, RAISE_A_BUG_NAVIGATION_FROM } from '@constants'
import { PokerTableType, useStores } from '@models'
import {
  convertNumberToCommasKLC,
  images,
  TRACK_EVENTS,
  trackCustomEventFirebase,
  transformGameActionHandHistory
} from '@utils'
import { useNavigation } from '@react-navigation/core'
import { cloneDeep } from 'lodash'
import { HandDetail, HandSummary, HandTagging } from './components'
import { styles } from './poker-modal-hand-history.styles'
import {
  InitialHandHistoryData,
  PokerModalHandHistoryDataRef,
  PokerModalHandHistoryProps,
  PokerModalHandHistoryRef,
  TAB_ITEMS
} from './poker-modal-hand-history.props'
import { translate } from '@translate'
import { ModalType, SwipeModalRef } from '@baazi-games/rn-components-swipe-modal'
import { PokerGameUtils } from '../../poker-table-main/utils'
import { HandReplayButton } from '../../../poker-table-replayer'
import { RaiseABugIngressButton } from '../../../raise-a-bug/components'
import { PokerTableView } from '../../../../models/poker-tables/poker-table-view'
import { PokerTableHandHistoryItemModel } from '../../poker-table-main/poker-table-main-state.props'

const ARROW_IN_ACTIVE_OPACITY = 0.2

const Loader = (): JSX.Element => (
  <View style={styles.LoaderContainer}>
    <LoadProgressV2 isForceDark={true} showLoaderText={false} />
  </View>
)

const isEqual = (array1: string[], array2: string[]): boolean => {
  if (array1 === array2) {
    return true
  }
  if (array1 == null || array2 == null) {
    return false
  }
  if (array1.length !== array2.length) {
    return false
  }

  const newA = [...array1].sort((a, b) => a > b ? -1 : 1)
  const newB = [...array2].sort((a, b) => a > b ? -1 : 1)

  for (let i = 0; i < newA.length; ++i) {
    if (newA[i] !== newB[i]) {
      return false
    }
  }
  return true
}

const getStakesText = (smallBlind: number, bigBlind: number): string => {
  if (smallBlind && bigBlind) {
    return `${convertNumberToCommasKLC(smallBlind, true, false, true)}/${convertNumberToCommasKLC(bigBlind, true, false, true)}`
  }
  return '-'
}

export const PokerModalHandHistory = memo(
  forwardRef((_props: PokerModalHandHistoryProps, ref: Ref<PokerModalHandHistoryRef>) => {
    const [data, setData] = useState<PokerModalHandHistoryDataRef>(InitialHandHistoryData)
    const [handIndex, setHandIndex] = useState(0)
    const [selectedTab, setSelectedTab] = useState<TAB_ITEMS>(TAB_ITEMS.NONE)

    const handHistoryModalRef = useRef<SwipeModalRef>(null)
    const isModalOpen = useRef<boolean>(false)
    const handHistoryData = useRef<PokerModalHandHistoryDataRef | null>(null)

    const [uniqueHandIds, setUniqueHandIds] = useState<string[]>([])
    const uniqueHandIdsRef = useRef<string[]>([])
    const [currentHandId, setCurrentHandId] = useState<string>('')

    const navigation = useNavigation()

    const store = useStores()

    const goToPreviousHand = useCallback(() => {
      if (handIndex < data.handHistory.length - 1) {
        if (data?.handHistory?.[handIndex]?.isCurrentHand) {
          setSelectedTab(TAB_ITEMS.SUMMARY)
        }
        setHandIndex(handIndex + 1)
      }
    }, [handIndex, data?.handHistory])

    const goToNextHand = useCallback(() => {
      if (handIndex > 0) {
        if (data?.handHistory?.[handIndex - 1]?.isCurrentHand) {
          setSelectedTab(TAB_ITEMS.CURRENT_HAND)
        }
        setHandIndex(handIndex - 1)
      }
    }, [data?.handHistory, handIndex])

    const handleHandHistoryReplay = useCallback(() => {
      const table = store.PokerTables.activeTable as PokerTableView
      const gameState = table?.c?.gameState
      const gameName = PokerGameUtils.getGameNameFromGameState(gameState)
      const miniGamesTypeId = gameState?.gameId

      const handHistoryList = cloneDeep(data.handHistory).reverse()
      const index = handHistoryList.length - handIndex - 1
      const hand = handHistoryList[index]

      trackCustomEventFirebase(TRACK_EVENTS.REPLAY_HAND_HISTORY_CLICK, store.AuthStore.userTypeInfo, {
        big_blind: gameState?.gameBigBlind,
        list_type: gameName,
        game_type: miniGamesTypeId,
        table_id: table?.id,
        hand_id: hand?.handId
      })
      navigation.navigate('PokerTableReplayer', {
        index,
        handHistoryList,
        tableId: table.id,
        gameName,
        miniGamesTypeId,
        numberOfSeats: gameState?.gameNumberOfSeats,
        isInteractiveRitEnabled: store.AppStaticConfigStore?.interactiveRitConfig?.isInteractiveRitEnabled
      })
    }, [data.handHistory, handIndex, navigation, store.AppStaticConfigStore, store.AuthStore, store.PokerTables.activeTable])

    const putUniqueHandIds = useRef((handsData: PokerModalHandHistoryDataRef) => {
      const handIdList: string[] = handsData?.handHistory?.length
        ? handsData.handHistory
          .map((hand: PokerTableHandHistoryItemModel) => (hand?.handId && !hand?.isCurrentHand) ? String(hand.handId) : '')
          .filter((handId) => handId !== '')
        : []

      if (!isEqual(handIdList, uniqueHandIdsRef.current)) {
        setUniqueHandIds([...handIdList])
        uniqueHandIdsRef.current = [...handIdList]
      }
    }).current

    const putData = useRef((isFirstOpen = true) => {
      if (isModalOpen.current && handHistoryData.current) {
        setData(handHistoryData.current)
        putUniqueHandIds(handHistoryData.current)
        if (isFirstOpen && handHistoryData.current.handHistory[0]?.isCurrentHand) {
          setSelectedTab(TAB_ITEMS.CURRENT_HAND)
        }
      }
    }).current

    const getData = useRef(async () => {
      const table = store.PokerTables.activeTable as PokerTableType
      const gameState = table.c.gameState
      const { gameSmallBlind, gameBigBlind, gameId } = gameState
      const _table = table.newGameEngine ? table : table.c
      const data = await _table.getGameHandHistory()
      const handHistory = transformGameActionHandHistory(data?.handHistory, table?.c?.gameState, store.AppStaticConfigStore.tournamentConfig?.dealerChatActionConfig?.enabled)
      if (data?.success || handHistory?.length) {
        handHistoryData.current = {
          loaded: true,
          handHistory,
          gameSmallBlind,
          gameBigBlind,
          gameId,
          roomId: table.roomId as number
        }
      } else {
        handHistoryData.current = { ...InitialHandHistoryData, loaded: true }
      }
      putData()
    }).current

    const show = useRef(() => {
      setHandIndex(0)
      setSelectedTab(TAB_ITEMS.SUMMARY)
      getData()
    }).current

    const hide = useRef(() => {
      handHistoryModalRef.current?.hide()
    }).current

    const onModalHide = useRef(() => {
      setSelectedTab(TAB_ITEMS.NONE)
      setData(InitialHandHistoryData)
      setHandIndex(-1)

      isModalOpen.current = false
      handHistoryData.current = null

      setCurrentHandId('')
      setUniqueHandIds([])
      uniqueHandIdsRef.current = []
    }).current

    const onModalShow = useRef(() => {
      isModalOpen.current = true
      putData()
    }).current

    const updateDealerChatActions = useCallback(() => {
      if (selectedTab !== TAB_ITEMS.NONE) {
        const table = store.PokerTables.activeTable as PokerTableType
        const updatedHandHistory = transformGameActionHandHistory(handHistoryData.current?.handHistory, table?.c?.gameState, store.AppStaticConfigStore.tournamentConfig?.dealerChatActionConfig?.enabled)
        if (handHistoryData.current) {
          handHistoryData.current = { ...handHistoryData.current, handHistory: updatedHandHistory }
          putData(false)
        }
      }
    }, [selectedTab])

    useImperativeHandle(ref, () => ({ show, hide, updateDealerChatActions }))

    const table = store.PokerTables.activeTable as PokerTableType
    const gameState = table?.c?.gameState
    const { handReplayerConfig } = store.AppStaticConfigStore
    const { enabledV2 } = store?.AppStaticConfigStore?.pokershotConfig || {}

    const handReplayerEnabled = table?.newGameEngine
      ? table?.isTourney
        ? handReplayerConfig?.enabledForNGETourney
        : handReplayerConfig?.enabledForNGE
      : handReplayerConfig?.enabledForOGE || false

    const showHandPlayer = handReplayerEnabled && data.handHistory.length > 0 && !data.handHistory[handIndex]?.isCurrentHand

    const showLeftArrow = data.handHistory?.length && handIndex < data.handHistory.length - 1
    const showRightArrow = data.handHistory?.length && handIndex !== 0

    const selectedHandHistory = data?.handHistory?.[handIndex]
    const isUserPartOfHand =
      selectedHandHistory?.playerDetails?.some((player) => player?.username === store?.AuthStore?.userNickname) || false
    const disableHandTagging = !enabledV2 || table?.isOFC || table?.isTableAllInFold || table?.isSuperHoldem || table?.isPrivateTable || selectedHandHistory?.isCurrentHand

    const gameInfo = {
      isCashGame: gameState?.isCashGame || false,
      isPrivateTable: gameState?.isPrivateTable || false,
      isSng: gameState?.isSng || false,
      isFreeRollTourney: gameState?.isFreeRollTourney || false,
      isTournament: gameState?.isTourney || false,
      isAllInFold: gameState?.isAllInFold || false,
      isPracticeGame: gameState?.isPracticeGame || false,
      isZoomGame: gameState?.isZoomGame || false,
      isOfc: false
    }
    const tableIdSplitted = String(table?.roomId || '')?.split(' ')
    const tableId = tableIdSplitted?.[tableIdSplitted?.length - 1]
    const handInfo = {
      gameInfo,
      handId: selectedHandHistory?.handId || '',
      stakeBB: selectedHandHistory?.bigBlind,
      tableId,
      miniGamesTypeId: gameState?.gameId,
      gametype: PokerGameUtils.getGameNameFromGameState(gameState),
      tournamentId: (table?.tournamentId as number) ?? null
    }

    const playerDetails = selectedHandHistory?.playerDetails || []

    const TabContent = useMemo(() => {
      if (selectedTab === TAB_ITEMS.DETAILS) {
        return (
          <View style={styles.FullFex}>
            <View style={styles.Tab}>
              <HandDetail handIndex={handIndex} data={data} />
            </View>
          </View>
        )
      } else if (selectedTab === TAB_ITEMS.SUMMARY) {
        return (
          <View style={styles.FullFex}>
            <View style={styles.Tab}>
              <HandSummary handIndex={handIndex} data={data} />
            </View>
          </View>
        )
      } else if (selectedTab === TAB_ITEMS.CURRENT_HAND) {
        return (
          <View style={styles.FullFex}>
            <View style={styles.Tab}>
              <HandDetail handIndex={handIndex} data={data} />
            </View>
          </View>
        )
      }
      return null
    }, [selectedTab, data, handIndex])

    const HandHistoryTabs = useMemo(() => {
      let tabs: TAB_ITEMS[]
      if (data?.handHistory?.[handIndex]?.isCurrentHand) {
        tabs = [TAB_ITEMS.CURRENT_HAND]
      } else {
        tabs = [TAB_ITEMS.SUMMARY, TAB_ITEMS.DETAILS]
      }
      return (
        <View style={styles.RowDirectionBox}>
          {tabs.map((item) => (
            <CustomTouchableOpacity key={`hh-tab-${item}`} style={styles.TabBar} onPress={() => setSelectedTab(item)}>
              <CustomFastText style={[
                styles.TabLabelText,
                (item === selectedTab && selectedTab !== TAB_ITEMS.CURRENT_HAND) ? styles.SelectedLabelText : {}
              ]}
              >
                {item}
              </CustomFastText>
              {(item === selectedTab && selectedTab !== TAB_ITEMS.CURRENT_HAND) ? <View style={styles.BlueBarView} /> : null}
            </CustomTouchableOpacity>
          ))}
        </View>
      )
    }, [data?.handHistory, handIndex, selectedTab])

    useEffect(() => {
      setCurrentHandId(String(data?.handHistory?.[handIndex]?.handId || ''))
    }, [data?.handHistory, handIndex])

    if (selectedTab === TAB_ITEMS.NONE) {
      return null
    }

    return (
      <SwipeModal
        isVisible={true}
        tag={'PokerModalHandHistory'}
        ref={handHistoryModalRef}
        onBackdropPress={hide}
        horizontal={true}
        animationOffset={-150}
        animationInDuration={250}
        animationOutDuration={50}
        slideDirection={'left'}
        showHeader={false}
        animatedContainerStyle={styles.ModalContainer}
        contentContainerStyle={styles.ModalContainer}
        modalType={ModalType.REANIMATED}
        lazy={false}
        enableSwipe={true}
        onModalHide={onModalHide}
        onModalShow={onModalShow}
      >
        {!data.loaded
          ? (
            <Loader />
          )
          : !data.handHistory.length
            ? (
              <View style={styles.LoaderContainer}>
                <GenericErrorLottie
                  detail={translate('emptyStateMessages.noHandHistoryAvailableText')}
                  lottieSource={images.image_no_chats}
                  isLottie={false}
                  isImage={true}
                />
              </View>
            )
            : (
              <View style={styles.SafeAreaContainer}>
                <View style={styles.HeaderTextContainer}>
                  <View style={styles.CardHistoryContainer}>
                    <CustomImage source={getImage('game_table_hand_history_icon')} style={styles.HandHistoryIcon} />
                    <CustomFastText style={styles.HeaderText}>{'Hand History'}</CustomFastText>
                  </View>
                  <View style={styles.HeaderOptionsContainer}>
                    {!disableHandTagging
                      ? (
                        <HandTagging
                          handIdList={uniqueHandIds}
                          isTourney={table?.isTourney}
                          isUserPartOfHand={isUserPartOfHand}
                          currentHandId={currentHandId}
                        />
                      )
                      : null
                    }
                    <RaiseABugIngressButton handInfo={handInfo} variant={RAISE_A_BUG_NAVIGATION_FROM.TABLE} playerDetails={playerDetails} />
                  </View>
                </View>
                <View style={styles.HeaderContainer}>
                  <View style={styles.StakeContainer}>
                    <CustomFastText style={styles.StakeText}>{table?.isTourney ? 'Blinds' : 'Stakes'}</CustomFastText>
                    <View style={styles.StakeContentContainer}>
                      <CustomFastText style={[styles.StakeText, styles.IdText]}>
                        {getStakesText(data.handHistory[handIndex]?.smallBlind || 0, data.handHistory[handIndex]?.bigBlind || 0)}
                      </CustomFastText>
                      <View style={[styles.GameTypeBadge, GameVariantColorPresets[data.gameId || 1]]}>
                        <CustomFastText style={styles.GameTypeBadgeText}>{GameVariants[data.gameId || 1] || GameVariants[1]}</CustomFastText>
                      </View>
                    </View>
                  </View>
                  <View style={styles.IdContainer}>
                    <CustomFastText style={styles.StakeText}>Hand ID</CustomFastText>
                    <View style={styles.StakeContentContainer}>
                      <CustomFastText style={[styles.StakeText, styles.IdText]}>{`${data.handHistory[handIndex]?.handId || ''}`}</CustomFastText>
                      <View style={styles.FakeGameTypeBadge} />
                    </View>
                  </View>
                </View>
                <View style={styles.TabContainer}>
                  <View style={styles.FullFex}>
                    {TabContent}
                    {HandHistoryTabs}
                  </View>
                  {showHandPlayer && <HandReplayButton style={styles.HandReplayButton} onPress={handleHandHistoryReplay} />}
                </View>
                <View style={styles.FooterContainer}>
                  <CustomTouchableOpacity
                    disabled={!showLeftArrow}
                    onPress={goToPreviousHand}
                    style={!showLeftArrow && { opacity: ARROW_IN_ACTIVE_OPACITY }}
                    debounceDelay={0}
                  >
                    <CustomImage style={styles.Icon} source={images.image_left_arrow} contentFit={'contain'} />
                  </CustomTouchableOpacity>
                  <View style={styles.TotalHistoryWrapper}>
                    <CustomFastText
                      style={styles.RecordText}
                    >{`${data.handHistory.length - handIndex} / ${data.handHistory.length}`}</CustomFastText>
                    <CustomFastText style={styles.RecordHelperText}>{`Showing last ${data.handHistory.length} hands`}</CustomFastText>
                  </View>
                  <CustomTouchableOpacity
                    disabled={!showRightArrow}
                    onPress={goToNextHand}
                    style={!showRightArrow && { opacity: ARROW_IN_ACTIVE_OPACITY }}
                    debounceDelay={0}
                  >
                    <CustomImage style={styles.Icon} source={images.image_right_arrow} contentFit={'contain'} />
                  </CustomTouchableOpacity>
                </View>
              </View>
            )}
      </SwipeModal>
    )
  })
)

PokerModalHandHistory.displayName = 'PokerModalHandHistory'
