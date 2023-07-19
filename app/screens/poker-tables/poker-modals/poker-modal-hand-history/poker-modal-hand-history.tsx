import React, { forwardRef, memo, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { Pressable, StatusBar, View } from 'react-native'

import { CustomImage, CustomText, CustomTextInput, Icon, SwipeModal } from '@components'
import { GameVariants } from '@constants'
import { useStores } from '@models'
import { colors } from '@theme'
import { AppHaptics, Device, images, trackCustomEventFirebase, TRACK_EVENTS } from '@utils'

import { useNavigation } from '@react-navigation/core'
import { HandReplayButton, getGameNameFromGameState } from '@screens'
import { cloneDeep } from 'lodash'
import { CustomisedTabBar, HandDetail, HandSummary } from './components'
import { styles } from './poker-modal-hand-history-style'
import { PokerModalHandHistoryComponentProps, PokerModalHandHistoryProps } from './poker-modal-hand-history.props'

const PokerModalHandHistoryComponent = memo(forwardRef((props: PokerModalHandHistoryComponentProps, ref) => {
  const {
    handHistory = [],
    gameId,
    renderContent,
    onHide,
    loaderContainerRef,
    loaderRef,
    onShow
  } = props

  const navigation = useNavigation()

  const store = useStores()

  const handHistoryRef = useRef([])
  const headerStakesTextRef = useRef(null)
  const bigBlindValueRef = useRef(0)
  const tabsRef = useRef([]).current
  const activeTabIndex = useRef(0)
  const currentHandIndex = useRef(0)

  const headerHandIdTextRef = useRef(null)
  const footerRecordIndexRef = useRef(null)
  const footerRecordHelperIndexRef = useRef(null)
  const mainContainerRef = useRef(null)
  const swipeModalRef = useRef(null)

  const leftArrowRef = useRef<any>(null)
  const rightArrowRef = useRef<any>(null)

  const updateNewRecord = (newIndex: number) => {
    bigBlindValueRef.current = handHistory[newIndex]?.bigBlind
    tabsRef[activeTabIndex.current] && tabsRef[activeTabIndex.current].updateHandIndex(newIndex)
    headerHandIdTextRef.current && headerHandIdTextRef.current.setNativeProps({ text: `${handHistory[newIndex]?.handId || ''}` })
    headerStakesTextRef.current && headerStakesTextRef.current.setNativeProps({ text: `${handHistory[newIndex]?.smallBlind}/${handHistory[newIndex]?.bigBlind} ${gameId ? GameVariants[gameId].toUpperCase() : ''}` })
    footerRecordIndexRef.current && footerRecordIndexRef.current.setNativeProps({ text: `${handHistory.length - newIndex} / ${handHistory.length}` })
    footerRecordHelperIndexRef.current && footerRecordHelperIndexRef.current.setNativeProps({ text: `Showing last ${handHistory.length} hands` })
  }

  useEffect(() => {
    if (handHistory) {
      handHistoryRef.current = handHistory
      if (handHistory.length) {
        tabsRef[activeTabIndex.current] && tabsRef[activeTabIndex.current].setNoRecordAvailable(false)
        rightArrowRef.current && rightArrowRef.current.setNativeProps({ opacity: 0.5 })
        updateNewRecord(currentHandIndex.current)
      } else {
        rightArrowRef.current && rightArrowRef.current.setNativeProps({ opacity: 0.5 })
        leftArrowRef.current && leftArrowRef.current.setNativeProps({ opacity: 0.5 })
        tabsRef[activeTabIndex.current] && tabsRef[activeTabIndex.current].setNoRecordAvailable(true)
      }
    }
  }, [handHistory, renderContent])

  const goToPreviousHand = () => {
    if (currentHandIndex.current < handHistory.length - 1) {

      rightArrowRef.current?.setNativeProps({ opacity: 1 })

      if (currentHandIndex.current === handHistory.length - 2) {
        leftArrowRef.current?.setNativeProps({ opacity: 0.5 })
      } else {
        leftArrowRef.current?.setNativeProps({ opacity: 1 })
      }

      const nextIndex = currentHandIndex.current + 1
      updateNewRecord(nextIndex)
      currentHandIndex.current = nextIndex
    }
  }

  const goToNextHand = () => {
    if (currentHandIndex.current > 0) {

      leftArrowRef.current?.setNativeProps({ opacity: 1 })
      if (currentHandIndex.current === 1) {
        rightArrowRef.current?.setNativeProps({ opacity: 0.5 })
      } else {
        rightArrowRef.current?.setNativeProps({ opacity: 1 })
      }

      const previousIndex = currentHandIndex.current - 1
      updateNewRecord(previousIndex)
      currentHandIndex.current = previousIndex
    }
  }

  const onTabPress = (index: number) => {
    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
    if (activeTabIndex.current !== index && tabsRef[index].handIndex !== currentHandIndex.current) {
      if (handHistory.length === 0) {
        tabsRef[index].setNoRecordAvailable(true)
      } else {
        tabsRef[index].setNoRecordAvailable(false)
      }
      tabsRef[index].updateHandIndex(currentHandIndex.current)
    }
    activeTabIndex.current = index
  }

  function handleHandHistoryReplay() {
    const table = store.PokerTables.activeTable
    const gameState = table.c.gameState
    const gameName = getGameNameFromGameState(gameState)
    const miniGamesTypeId = gameState.gameId

    const handHistoryList = cloneDeep(handHistory).reverse()
    const index = handHistoryList.length - currentHandIndex.current - 1
    const hand = handHistoryList[index]

    trackCustomEventFirebase(TRACK_EVENTS.REPLAY_HAND_HISTORY_CLICK, store.AuthStore,
      {
        big_blind: gameState?.gameBigBlind,
        list_type: gameName,
        game_type: miniGamesTypeId,
        table_id: table.id,
        hand_id: hand.handId,
      },
    )

    navigation.navigate('PokerTableReplayer', { index, handHistoryList, tableId: table.id, gameName, miniGamesTypeId })
  }

  const show = useRef(() => {
    currentHandIndex.current = 0
    swipeModalRef.current?.show()
  }).current

  const hide = useRef(() => {
    swipeModalRef.current?.hide()
  }).current

  const onModalHide = useRef(() => {
    currentHandIndex.current = -1
    activeTabIndex.current = 0
    tabsRef.forEach(tab => { tab && tab.updateHandIndex(currentHandIndex.current) })
    onHide()
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  const table = store.PokerTables.activeTable
  const { handReplayerConfig } = store.AppStaticConfigStore
  const handReplayerEnabled =
    (table?.newGameEngine && handReplayerConfig?.enabledForNGE) || (!table?.newGameEngine && handReplayerConfig?.enabledForOGE)

  const showHandPlayer = handReplayerEnabled && handHistory.length > 0

  return (
    <SwipeModal
      tag={'PokerModalHandHistory'}
      ref={swipeModalRef}
      loaderRef={loaderRef}
      loaderContainerRef={loaderContainerRef}
      onBackdropPress={hide}
      horizontal={true}
      animationOffset={-150}
      animationInDuration={250}
      animationOutDuration={250}
      slideDirection={'left'}
      showHeader={false}
      animatedContainerStyle={styles.ModalContainer}
      contentContainerStyle={styles.ModalContainer}
      lazy={true}
      renderContent={renderContent}
      onModalHide={onModalHide}
      onModalShow={onShow}
    >
      <View
        ref={mainContainerRef}
        style={[styles.SafeAreaContainer, { paddingTop: Device.isAndroid ? StatusBar.currentHeight : Device.insetTop }]}
      >
        <View style={styles.HeaderContainer}>
          <View style={styles.HeaderTextContainer}>
            <Icon name={'table-hands'} size={26} color={colors.palette.whiteFF}/>
            <CustomText style={styles.HeaderText}>Hand History</CustomText>
          </View>
          <View style={styles.HeaderInfoContainer}>
            <View style={styles.StakeContainer}>
              <CustomText style={styles.StakeText}>Stakes</CustomText>
              <CustomTextInput ref={headerStakesTextRef} editable={false} style={styles.IdText} underlineColorAndroid={null} />
            </View>
            <View style={styles.IdContainer}>
              <CustomText style={styles.StakeText}>Hand ID</CustomText>
              <CustomTextInput ref={headerHandIdTextRef} editable={false} style={styles.IdText} underlineColorAndroid={null}/>
            </View>
          </View>
        </View>

        <View style={styles.TabContainer}>
          <CustomisedTabBar
            onTabPress={onTabPress}
            state={{ routes: [{ name: 'Summary' }, { name: 'Details' }] }}
            tabs={[
              { Tab: HandSummary, props: { ref: (ref) => { tabsRef[0] = ref }, handHistoryRef, bigBlind: bigBlindValueRef.current } },
              { Tab: HandDetail, props: { ref: (ref) => { tabsRef[1] = ref }, handHistoryRef, bigBlind: bigBlindValueRef.current } },
            ]}
          />
          {showHandPlayer && <HandReplayButton style={styles.HandReplayButton} onPress={handleHandHistoryReplay}/>}
        </View>

        <View style={styles.FooterContainer}>
          <Pressable ref={leftArrowRef} onPress={goToPreviousHand}>
            <CustomImage style={styles.Icon} source={images['image_left_arrow']}/>
          </Pressable>
          <View style={styles.totalHistoryWrapper} >
            <CustomTextInput ref={footerRecordIndexRef} style={styles.RecordText} editable={false} underlineColorAndroid={null}/>
            <View style={styles.RecordHelper}>
              <CustomTextInput ref={footerRecordHelperIndexRef} style={styles.RecordHelperText} editable={false} underlineColorAndroid={null}/>
            </View>
          </View>
          <Pressable ref={rightArrowRef} onPress={goToNextHand}>
            <CustomImage style={styles.Icon} source={images['image_right_arrow']}/>
          </Pressable>
        </View>
      </View>
    </SwipeModal>
  )
}))

const initialState = { loaded: false, handHistory: [], gameSmallBlind: 0, gameBigBlind: 0, gameId: 0, roomId: null }

export const PokerModalHandHistory = forwardRef((props: PokerModalHandHistoryProps, ref) => {

  const store = useStores()
  const handHistoryRef = useRef(null)
  const [data, setData] = useState(initialState)

  const loaderContainerRef = useRef<View>(null)
  const loaderRef = useRef<View>(null)
  const isModalOpen = useRef(false)
  const handHistoryData = useRef(null)

  const loaderHide = useRef(() => {
    loaderContainerRef?.current?.setNativeProps({ display: 'none', style: { position: 'relative' } })
    loaderRef?.current?.setNativeProps({ animating: false })
  }).current

  const loaderShow = useRef(() => {
    loaderContainerRef?.current?.setNativeProps({ display: 'flex', style: { position: 'absolute' } })
    loaderRef?.current?.setNativeProps({ animating: true })
  }).current

  const putData = useRef(() => {
    if (isModalOpen.current && handHistoryData.current) {
      setData(handHistoryData.current)
      loaderHide()
    }
  }).current

  const getGameHandHistory = useRef(async () => {
    const table = store.PokerTables.activeTable
    const gameState = store.PokerTables.activeTable.c.gameState
    const { gameSmallBlind, gameBigBlind, gameId } = gameState
    const _table = table.newGameEngine ? table : table.c
    const data = await _table.getGameHandHistory()
    if (data?.success) {
      handHistoryData.current = {
        loaded: true,
        handHistory: data.handHistory,
        gameSmallBlind,
        gameBigBlind,
        gameId,
        roomId: table.roomId,
      }
    } else {
      handHistoryData.current = { ...initialState, loaded: true }
    }
    putData()
  }).current

  const onShow = useRef(async () => {
    isModalOpen.current = true
    putData()
  }).current

  const onHide = useRef(() => {
    isModalOpen.current = false
    handHistoryData.current = null
    loaderHide()
    setData(initialState)
  }).current

  const show = async () => {
    if (store.PokerTables.activeTable && store.PokerTables.activeTable.connected) {
      loaderShow()
      handHistoryRef.current?.show()
      await getGameHandHistory()
    }
  }

  const hide = () => {
    handHistoryRef.current?.hide()
    loaderHide()
  }

  useImperativeHandle(ref, () => ({ show, hide }))

  return (
    <PokerModalHandHistoryComponent
      ref={handHistoryRef}
      handHistory={data.handHistory}
      gameId={data.gameId}
      renderContent={data.loaded}
      loaderContainerRef={loaderContainerRef}
      loaderRef={loaderRef}
      onHide={onHide}
      onShow={onShow}
    />
  )
})
