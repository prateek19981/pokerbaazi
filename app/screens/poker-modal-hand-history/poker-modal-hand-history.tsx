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
import { ActivityIndicator, Text, TextInput, TouchableOpacity, View } from 'react-native'
import * as Haptics from 'expo-haptics'
import { SwipeModal } from '@components'
import { styles } from './poker-modal-hand-history-style'
import { SafeAreaView } from 'react-native-safe-area-context'
import { colors, Icon } from '@theme'
import { translate } from '../../i18n'
import { CustomisedTabBar, HandDetail, HandSummary } from './components'
import LeftArrowIcon from './assets/left-arrow.svg'
import RightArrowIcon from './assets/right-arrow.svg'

interface PokerModalHandHistoryProps {
  lazy: boolean
}

const PokerModalHandHistoryComponent = memo(forwardRef((props: PokerModalHandHistoryComponentProps, ref) => {

  const store = useStores()
  const { handHistory = [], setHandHistory, smallBlind, bigBlind, gameId, lazy, getGameHandHistory, onHide } = props
  const handHistoryRef = useRef([])
  const tabsRef = useRef([]).current
  const activeTabIndex = useRef(0)
  const currentHandIndex = useRef(0)

  const headerHandIdTextRef = useRef(null)
  const footerRecordIndexRef = useRef(null)
  const footerRecordHelperIndexRef = useRef(null)
  const swipeModalRef = useRef(null)
  const loaderRef = useRef<ActivityIndicator>(null)
  const mainContainerRef = useRef<View>(null)
  const footerRef = useRef<View>(null)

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
        updateNewRecord(currentHandIndex.current)
      } else {
        tabsRef[activeTabIndex.current] && tabsRef[activeTabIndex.current].setNoRecordAvailable(true)
      }
    }
    mainContainerRef.current && mainContainerRef.current.setNativeProps({ display: 'flex' })
    footerRef.current && footerRef.current.setNativeProps({ display: 'flex' })
    loaderRef.current && loaderRef.current.setNativeProps({ animating: false })
  }, [handHistory, lazy])

  const goToPreviousHand = () => {
    if (currentHandIndex.current < handHistory.length - 1) {
      const nextIndex = currentHandIndex.current + 1
      updateNewRecord(nextIndex)
      currentHandIndex.current = nextIndex
    }
  }

  const goToNextHand = () => {
    if (currentHandIndex.current > 0) {
      const previousIndex = currentHandIndex.current - 1
      updateNewRecord(previousIndex)
      currentHandIndex.current = previousIndex
    }
  }

  const onTabPress = (index) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).then()
    if (activeTabIndex.current !== index && tabsRef[index].handIndex !== currentHandIndex.current) {
      if (handHistory.length === 0) {
        !!handHistory.length && tabsRef[index].setNoRecordAvailable(true)
      } else {
        tabsRef[index].setNoRecordAvailable(false)
      }
      tabsRef[index].updateHandIndex(currentHandIndex.current)
    }
    activeTabIndex.current = index
  }

  const show = useRef(() => {
    currentHandIndex.current = 0
    loaderRef.current && loaderRef.current.setNativeProps({ animating: true })
    mainContainerRef.current && mainContainerRef.current.setNativeProps({ display: 'none' })
    footerRef.current && footerRef.current.setNativeProps({ display: 'none' })
    swipeModalRef.current.show()
  }).current

  const hide = useRef(() => {
    swipeModalRef.current && swipeModalRef.current.hide()
    loaderRef.current && loaderRef.current.setNativeProps({ animating: false })
    currentHandIndex.current = -1
    // tabsRef.forEach(tab => { tab && tab.updateHandIndex(currentHandIndex.current) })
  }).current

  useImperativeHandle(ref, () => ({ show, hide }))

  const onModalHide = useRef(() => {
    store.PokerTables.setShowHandHistory(false)
    tabsRef.forEach(tab => { tab && tab.updateHandIndex(currentHandIndex.current) })
    onHide()
  }).current

  return (
    <SwipeModal
      ref={swipeModalRef}
      loaderRef={loaderRef}
      onBackdropPress={() => { store.PokerTables.setShowHandHistory(false) }}
      horizontal={true}
      onModalHide={() => { onModalHide() }}
      animationOffset={-100}
      slideDirection={'left'}
      showHeader={false}
      animatedContainerStyle={styles.ModalContainer}
      contentContainerStyle={styles.ModalContainer}
      onModalShow={!lazy ? getGameHandHistory : null}
      lazy={lazy}
    >
      <SafeAreaView
        style={styles.SafeAreaContainer}
        edges={['top', 'right', 'left']}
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

        <ActivityIndicator ref={loaderRef} style={styles.AbsoluteCenter} color={colors.palette.grey99} size={'large'} animating={false}/>

        <View ref={mainContainerRef} style={styles.TabContainer}>
          <CustomisedTabBar
            onTabPress={onTabPress}
            state={{ routes: [{ name: 'Summary' }, { name: 'Details' }] }}
            tabs={[
              { Tab: HandSummary, props: { ref: (ref) => { tabsRef[0] = ref }, handHistoryRef } },
              { Tab: HandDetail, props: { ref: (ref) => { tabsRef[1] = ref }, handHistoryRef } },
            ]}
          />
        </View>

        <View ref={footerRef} style={styles.FooterContainer} >
          <TouchableOpacity onPress={goToPreviousHand} activeOpacity={0.6}>
            <LeftArrowIcon height={30} width={30}/>
          </TouchableOpacity>
          <TextInput ref={footerRecordIndexRef} style={styles.RecordText} editable={false} underlineColorAndroid={null} multiline={true}/>
          <View style={styles.RecordHelper}>
            <TextInput ref={footerRecordHelperIndexRef} style={styles.RecordHelperText} editable={false} underlineColorAndroid={null} multiline={true}/>
          </View>
          <TouchableOpacity onPress={goToNextHand} activeOpacity={0.6}>
            <RightArrowIcon height={30} width={30}/>
          </TouchableOpacity>
        </View>

      </SafeAreaView>
    </SwipeModal>
  )
}))

export const PokerModalHandHistory: Component<PokerModalHandHistoryProps> = observer((props) => {

  const { lazy } = props

  const store = useStores()
  const handHistoryRef = useRef(null)

  const table = store.PokerTables.activeTable
  const isVisible = store.PokerTables.showHandHistory.isVisible

  const tableIndex = store.PokerTables.openTables.findIndex(pokerTable => pokerTable === table)
  const gameState = useGameState(tableIndex)

  const { gameSmallBlind, gameBigBlind, gameId } = gameState.state || { }

  const [list, setList] = useState([])
  const [renderData, setRenderData] = useState(lazy)

  const getGameHandHistory = async () => {
    const handHistory = await table.c.getGameHandHistory()
    setList(handHistory)
    !lazy && setRenderData(true)
  }

  const onHide = () => {
    !lazy && setRenderData(false)
    setList([])
  }

  useEffect(() => {
    (async () => {
      if (table && isVisible) {
        handHistoryRef.current.show()
        lazy && await getGameHandHistory() // If pre render then request will be sent from this useEffect else on modal opening
      } else {
        handHistoryRef.current.hide()
      }
    })()
  }, [table, isVisible])

  return (
    <PokerModalHandHistoryComponent
      ref={handHistoryRef}
      smallBlind={gameSmallBlind}
      bigBlind={gameBigBlind}
      handHistory={list}
      gameId={gameId}
      setHandHistory={setList}
      getGameHandHistory={getGameHandHistory}
      lazy={renderData}
      onHide={onHide}
    />
  )
})
