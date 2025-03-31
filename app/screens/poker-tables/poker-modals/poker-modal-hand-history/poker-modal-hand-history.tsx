import React, { forwardRef, memo, Ref, useCallback, useImperativeHandle, useMemo, useRef, useState, JSX } from 'react'
import { ActivityIndicator, View } from 'react-native'
import { CustomImage, CustomPressable, CustomText, CustomTouchableOpacity, GenericErrorLottie, Icon, SwipeModal } from '@components'
import { GameVariants, RAISE_A_BUG_NAVIGATION_FROM } from '@constants'
import { useStores } from '@models'
import { colors } from '@theme'
import { images, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { useNavigation } from '@react-navigation/core'
import { cloneDeep } from 'lodash'
import { HandDetail, HandSummary } from './components'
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
import { HandInfo, RaiseABugIngressButton } from '../../../raise-a-bug/components'
import { PokerTableView } from '../../../../models/poker-tables/poker-table-view'

const ARROW_IN_ACTIVE_OPACITY = 0.2

const Loader = (): JSX.Element => (
  <View style={styles.LoaderContainer}>
    <ActivityIndicator color={colors.palette.white} size={'large'} />
  </View>
)

export const PokerModalHandHistory = memo(
  forwardRef((_props: PokerModalHandHistoryProps, ref: Ref<PokerModalHandHistoryRef>) => {
    const [data, setData] = useState<PokerModalHandHistoryDataRef>(InitialHandHistoryData)
    const [handIndex, setHandIndex] = useState(0)
    const [selectedTab, setSelectedTab] = useState<TAB_ITEMS>(TAB_ITEMS.NONE)

    const handHistoryModalRef = useRef<SwipeModalRef>(null)
    const isModalOpen = useRef<boolean>(false)
    const handHistoryData = useRef<PokerModalHandHistoryDataRef | null>(null)

    const navigation = useNavigation()

    const store = useStores()

    const goToPreviousHand = useCallback(() => {
      if (handIndex < data.handHistory.length - 1) {
        setHandIndex(handIndex + 1)
      }
    }, [handIndex, data.handHistory])

    const goToNextHand = useCallback(() => {
      if (handIndex > 0) {
        setHandIndex(handIndex - 1)
      }
    }, [handIndex])

    const handleHandHistoryReplay = useCallback(() => {
      const table = store.PokerTables.activeTable as PokerTableView
      const gameState = table?.c?.gameState
      const gameName = PokerGameUtils.getGameNameFromGameState(gameState)
      const miniGamesTypeId = gameState?.gameId

      const handHistoryList = cloneDeep(data.handHistory).reverse()
      const index = handHistoryList.length - handIndex - 1
      const hand = handHistoryList[index]

      trackCustomEventFirebase(TRACK_EVENTS.REPLAY_HAND_HISTORY_CLICK, store.AuthStore, {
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

    const putData = useRef(() => {
      if (isModalOpen.current && handHistoryData.current) {
        setData(handHistoryData.current)
      }
    }).current

    const getData = useRef(async () => {
      const table = store.PokerTables.activeTable as PokerTableView
      const gameState = table?.c?.gameState
      const { gameSmallBlind, gameBigBlind, gameId } = gameState
      const _table = table?.newGameEngine ? table : table?.c
      const gameHandHistoryData = await _table.getGameHandHistory()
      if (gameHandHistoryData?.success) {
        handHistoryData.current = {
          loaded: true,
          handHistory: gameHandHistoryData.handHistory,
          gameSmallBlind,
          gameBigBlind,
          gameId,
          roomId: table.roomId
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
    }).current

    const onModalShow = useRef(() => {
      isModalOpen.current = true
      putData()
    }).current

    useImperativeHandle(ref, () => ({ show, hide }))

    const table = store.PokerTables.activeTable as PokerTableView
    const gameState = table?.c?.gameState
    const { handReplayerConfig } = store.AppStaticConfigStore

    const handReplayerEnabled = table?.newGameEngine
      ? (table?.isTourney ? handReplayerConfig?.enabledForNGETourney : handReplayerConfig?.enabledForNGE)
      : handReplayerConfig?.enabledForOGE || false

    const showHandPlayer = handReplayerEnabled && data.handHistory.length > 0

    const showLeftArrow = data.handHistory?.length && handIndex < data.handHistory.length - 1
    const showRightArrow = data.handHistory?.length && handIndex !== 0

    const selectedHandHistory = data.handHistory[handIndex]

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
    const handInfo: HandInfo = {
      gameInfo,
      handId: selectedHandHistory?.handId || '',
      stakeBB: selectedHandHistory?.bigBlind,
      tableId,
      miniGamesTypeId: gameState?.gameId,
      gameType: PokerGameUtils.getGameNameFromGameState(gameState)
    }

    if (table?.tournamentId) {
      handInfo.tournamentId = table.tournamentId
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
      }
      return null
    }, [selectedTab, data, handIndex])

    const HandHistoryTabs = useMemo(() => {
      const tabs = [TAB_ITEMS.SUMMARY, TAB_ITEMS.DETAILS]
      return (
        <>
          <View style={styles.RowDirectionBox}>
            {tabs.map((item) => (
              <CustomPressable useRn={true} key={`hh-tab-${item}`} style={styles.TabBar} onPress={() => setSelectedTab(item)}>
                <View style={styles.TabLabelContainer}>
                  <CustomText style={styles.TabLabelText}>{item}</CustomText>
                </View>
                {item === selectedTab ? <View style={styles.BlueBarView} /> : null}
              </CustomPressable>
            ))}
          </View>
        </>
      )
    }, [selectedTab])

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
        animationOutDuration={250}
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
                    <Icon name={'table-hands'} size={26} color={colors.palette.whiteFF} />
                    <CustomText style={styles.HeaderText}>Hand History</CustomText>
                  </View>
                  <RaiseABugIngressButton handInfo={handInfo} variant={RAISE_A_BUG_NAVIGATION_FROM.TABLE} playerDetails={playerDetails} />
                </View>
                <View style={styles.HeaderContainer}>
                  <View style={styles.StakeContainer}>
                    <CustomText style={styles.StakeText}>Stakes</CustomText>
                    <CustomText style={styles.IdText}>
                      {`${data.handHistory[handIndex]?.smallBlind}/${data.handHistory[handIndex]?.bigBlind} ${data.gameId ? GameVariants[data.gameId].toUpperCase() : ''}`}
                    </CustomText>
                  </View>
                  <View style={styles.IdContainer}>
                    <CustomText style={styles.StakeText}>Hand ID</CustomText>
                    <CustomText style={styles.IdText}>{`${data.handHistory[handIndex]?.handId || ''}`}</CustomText>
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
                  <View style={styles.totalHistoryWrapper}>
                    <CustomText style={styles.RecordText}>{`${data.handHistory.length - handIndex} / ${data.handHistory.length}`}</CustomText>
                    <View style={styles.RecordHelper}>
                      <CustomText style={styles.RecordHelperText}>{`Showing last ${data.handHistory.length} hands`}</CustomText>
                    </View>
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
