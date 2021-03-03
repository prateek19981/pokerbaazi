import * as React from 'react'
import {
  forwardRef,
  FunctionComponent as Component,
  memo,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { useGameState } from '../poker-table-main/poker-table-main-state'
import { PokerModalHandHistoryComponentProps } from './poker-modal-hand-history.props'
import {
  ActivityIndicator,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Pressable,
  SafeAreaViewComponent,
} from 'react-native'
import * as Haptics from 'expo-haptics'
import { CustomImage, SwipeModal } from '@components'
import { styles } from './poker-modal-hand-history-style'
import { SafeAreaView } from 'react-native-safe-area-context'
import { colors, Icon } from '@theme'
import { translate } from '../../i18n'
import { CustomisedTabBar, HandDetail, HandSummary } from './components'
import { Device, images } from '@utils'

const rightArrow = images['image_right_arrow']
const leftArrow = images['image_left_arrow']

interface PokerModalHandHistoryProps { }

const PokerModalHandHistoryComponent = memo(forwardRef((props: PokerModalHandHistoryComponentProps, ref) => {

  const store = useStores()
  const {
    handHistory = [],
    smallBlind,
    bigBlind,
    gameId,
    renderContent,
    onHide,
    loaderContainerRef,
    loaderRef,
    setModalOpen
  } = props
  const handHistoryRef = useRef([])
  const tabsRef = useRef([]).current
  const activeTabIndex = useRef(0)
  const currentHandIndex = useRef(0)

  const headerHandIdTextRef = useRef<TextInput>(null)
  const footerRecordIndexRef = useRef<TextInput>(null)
  const footerRecordHelperIndexRef = useRef<TextInput>(null)
  const mainContainerRef = useRef(null)
  const swipeModalRef = useRef(null)

  const leftArrowRef = useRef<TouchableOpacity>(null)
  const rightArrowRef = useRef<TouchableOpacity>(null)

  const updateNewRecord = (newIndex: number) => {
    tabsRef[activeTabIndex.current] && tabsRef[activeTabIndex.current].updateHandIndex(newIndex)
    headerHandIdTextRef.current && headerHandIdTextRef.current.setNativeProps({ text: `${handHistory[newIndex]?.handId || ''}` })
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

      rightArrowRef.current.setNativeProps({ opacity: 1 })

      if (currentHandIndex.current === handHistory.length - 2) {
        leftArrowRef.current.setNativeProps({ opacity: 0.5 })
      } else {
        leftArrowRef.current.setNativeProps({ opacity: 1 })
      }

      const nextIndex = currentHandIndex.current + 1
      updateNewRecord(nextIndex)
      currentHandIndex.current = nextIndex
    }
  }

  const goToNextHand = () => {
    if (currentHandIndex.current > 0) {

      leftArrowRef.current.setNativeProps({ opacity: 1 })
      if (currentHandIndex.current === 1) {
        rightArrowRef.current.setNativeProps({ opacity: 0.5 })
      } else {
        rightArrowRef.current.setNativeProps({ opacity: 1 })
      }

      const previousIndex = currentHandIndex.current - 1
      updateNewRecord(previousIndex)
      currentHandIndex.current = previousIndex
    }
  }

  const onTabPress = (index: number) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).then()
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

  const show = useRef(() => {
    currentHandIndex.current = 0
    swipeModalRef.current.show()
  }).current

  const hide = useRef(() => {
    swipeModalRef.current && swipeModalRef.current.hide()
    currentHandIndex.current = -1
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  const onModalHide = useRef(() => {
    store.PokerTables.setShowHandHistory(false)
    tabsRef.forEach(tab => { tab && tab.updateHandIndex(currentHandIndex.current) })
    onHide()
  }).current

  // const onLayout = () => {
  //   mainContainerRef.current &&
  //   mainContainerRef.current.measure(() => {
  //     loaderContainerRef.current && loaderContainerRef.current.setNativeProps({ display: 'none', style: { position: 'relative' } })
  //     loaderRef.current.setNativeProps({ animating: false })
  //   })
  // }

  return (
    <SwipeModal
      tag={'PokerModalHandHistory'}
      ref={swipeModalRef}
      loaderRef={loaderRef}
      loaderContainerRef={loaderContainerRef}
      onBackdropPress={() => { store.PokerTables.setShowHandHistory(false) }}
      horizontal={true}
      onModalHide={() => { onModalHide() }}
      animationOffset={-100}
      slideDirection={'left'}
      showHeader={false}
      animatedContainerStyle={styles.ModalContainer}
      contentContainerStyle={styles.ModalContainer}
      lazy={true}
      renderContent={renderContent}
      onModalShow={() => { setModalOpen() }}
    >
      <View
        ref={mainContainerRef}
        style={[styles.SafeAreaContainer, { paddingTop: Device.insetTop }]}
      >
        <View style={styles.HeaderContainer}>
          <View style={styles.HeaderTextContainer}>
            <Icon name={'table-hands'} size={26} color={colors.palette.whiteFF}/>
            <Text style={styles.HeaderText}>Hand History</Text>
          </View>
          <View style={styles.HeaderInfoContainer}>
            <View style={styles.StakeContainer}>
              <Text style={styles.StakeText}>Stakes </Text>
              <TextInput editable={false} style={styles.IdText}>
                ({smallBlind}/{bigBlind} {gameId ? translate(`gameVariants.variant-${gameId}`).toUpperCase() : ''})
              </TextInput>
            </View>
            <View style={styles.IdContainer}>
              <Text style={styles.StakeText}>Hand ID </Text>
              <TextInput ref={headerHandIdTextRef} editable={false} style={styles.IdText} underlineColorAndroid={null}/>
            </View>
          </View>
        </View>

        <View style={styles.TabContainer}>
          <CustomisedTabBar
            onTabPress={onTabPress}
            state={{ routes: [{ name: 'Summary' }, { name: 'Details' }] }}
            tabs={[
              { Tab: HandSummary, props: { ref: (ref) => { tabsRef[0] = ref }, handHistoryRef } },
              { Tab: HandDetail, props: { ref: (ref) => { tabsRef[1] = ref }, handHistoryRef } },
            ]}
          />
        </View>

        <View style={styles.FooterContainer}>
          <Pressable ref={leftArrowRef} onPress={goToPreviousHand}>
            <CustomImage style={styles.Icon} source={leftArrow}/>
          </Pressable>
          <View style={styles.totalHistoryWrapper} >
            <TextInput ref={footerRecordIndexRef} style={styles.RecordText} editable={false} underlineColorAndroid={null} multiline={true}/>
            <View style={styles.RecordHelper}>
              <TextInput ref={footerRecordHelperIndexRef} style={styles.RecordHelperText} editable={false} underlineColorAndroid={null} multiline={true}/>
            </View>
          </View>
          <Pressable ref={rightArrowRef} onPress={goToNextHand}>
            <CustomImage style={styles.Icon} source={rightArrow}/>
          </Pressable>
        </View>
      </View>
    </SwipeModal>
  )
}))

export const PokerModalHandHistory: Component<PokerModalHandHistoryProps> = observer((props) => {

  const store = useStores()
  const handHistoryRef = useRef(null)

  const isVisible = store.PokerTables.showHandHistory.isVisible

  const [data, setData] = useState({ loaded: false, handHistory: [], gameSmallBlind: 0, gameBigBlind: 0, gameId: 0, roomId: null })

  const loaderContainerRef = useRef<View>(null)
  const loaderRef = useRef<View>(null)
  const isModalOpen = useRef(false)
  const isDataReceived = useRef(false)

  const loaderHide = () => {
    loaderContainerRef.current && loaderContainerRef.current.setNativeProps({ display: 'none', style: { position: 'relative' } })
    loaderRef.current && loaderRef.current.setNativeProps({ animating: false })
  }

  const setModalOpen = () => {
    if (isDataReceived) {
      loaderHide()
    }
    isModalOpen.current = true
  }

  const loaderShow = () => {
    loaderContainerRef.current && loaderContainerRef.current.setNativeProps({ display: 'flex', style: { position: 'absolute' } })
    loaderRef.current && loaderRef.current.setNativeProps({ animating: true })
  }

  const getGameHandHistory = useRef(async () => {
    const table = store.PokerTables.activeTable
    const gameState = useGameState(table.roomId)

    const { gameSmallBlind, gameBigBlind, gameId } = gameState.state
    const handHistory = await table.c.getGameHandHistory()

    setData({ loaded: true, handHistory, gameSmallBlind, gameBigBlind, gameId, roomId: table.roomId })

    if (isModalOpen) {
      loaderHide()
    }
    isDataReceived.current = true

  }).current

  const onHide = () => {
    setData({ loaded: false, handHistory: [], gameSmallBlind: 0, gameBigBlind: 0, gameId: 0, roomId: null })
  }

  const showModal = () => {
    loaderShow()
    handHistoryRef.current && handHistoryRef.current.show()
  }

  const hideModal = () => {
    handHistoryRef.current && handHistoryRef.current.hide()
    loaderHide()
  }

  // console.log('PokerModalHandHistoryComponent Render')

  useEffect(() => {
    (async () => {
      if (store.PokerTables.activeTable && store.PokerTables.activeTable.connected && isVisible) {
        getGameHandHistory()
        showModal()
      } else {
        hideModal()
      }
    })()
  }, [isVisible])

  return (
    <PokerModalHandHistoryComponent
      ref={handHistoryRef}
      smallBlind={data.gameSmallBlind}
      bigBlind={data.gameBigBlind}
      handHistory={data.handHistory}
      gameId={data.gameId}
      renderContent={data.loaded}
      onHide={onHide}
      loaderContainerRef={loaderContainerRef}
      loaderRef={loaderRef}
      setModalOpen={setModalOpen}
    />
  )
})
