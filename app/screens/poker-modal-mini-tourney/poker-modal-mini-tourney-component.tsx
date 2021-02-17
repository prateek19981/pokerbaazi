import React, { forwardRef, memo, useImperativeHandle, useRef } from 'react'
import { ActivityIndicator, View } from 'react-native'
import { PokerModalMiniTourneyProps } from './poker-modal-mini-tourney.props'
import { styles } from './poker-modal-mini-tourney.styles'
import { colors } from '@theme'
import { SwipeModal } from '@components'
import { useStores } from '@models'
import { TourneyHeader } from './components/tourney-header/tourney-header'
import { RankingList } from './components/ranking-list/ranking-list'
import { TableList } from './components/table-list/table-list'
import { PrizeList } from './components/prize-list/prize-list'
import { BlindList } from './components/blind-list/blind-list'
import { CustomisedTabBar } from './components/tab/tab'
import * as Haptics from 'expo-haptics'

export const PokerModalMiniTourneyComponent = memo(forwardRef((props: PokerModalMiniTourneyProps, ref) => {
  const { data, stakeDetails, onTablePress } = props
  const store = useStores()
  const unsubscribe = useRef(null)
  const pokerMiniTourneyModalRef = useRef(null)
  const loaderContainerRef = useRef<View>(null)
  const loaderRef = useRef<View>(null)
  const contentRef = useRef<View>(null)

  const {
    tourneyDetails,
    playerEntriesList,
    tableList,
    prizeList,
    winnerList,
    isAddOnAvailable,
    gameLevel
  } = data || { }

  const toggleLoader = useRef((show: boolean) => {
    if (show) {
      loaderContainerRef.current && loaderContainerRef.current.setNativeProps({ display: 'flex' })
      loaderRef.current && loaderRef.current.setNativeProps({ animating: true })
      contentRef.current && contentRef.current.setNativeProps({ display: 'none' })
    } else {
      contentRef.current && contentRef.current.setNativeProps({ display: 'flex' })
      loaderContainerRef.current && loaderContainerRef.current.setNativeProps({ display: 'none' })
      loaderRef.current && loaderRef.current.setNativeProps({ animating: false })
    }
  }).current

  const hide = useRef(() => {
    pokerMiniTourneyModalRef.current.hide()
    loaderRef.current && loaderRef.current.setNativeProps({ animating: false })
  }).current

  const onTabPress = (index) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).then()
  }

  useImperativeHandle(ref, () => ({
    show: pokerMiniTourneyModalRef.current.show,
    hide,
    toggleLoader
  }))

  const onModalHide = useRef(() => {
    store.PokerTables.setShowMiniTourneyLobby(false)
  }).current

  return (
    <SwipeModal
      ref = {pokerMiniTourneyModalRef}
      tag={'PokerTourneyLobby'}
      onBackdropPress={onModalHide}
      onModalHide={onModalHide}
      showHeader={false}
      horizontal={true}
      slideDirection={'right'}
      animationOffset={-200}
      animationDuration={300}
      animatedContainerStyle={styles.ModalContainer}
      contentContainerStyle={styles.ModalContainer}
    >

      <View ref={loaderContainerRef} style={styles.LoaderContainer}>
        <ActivityIndicator ref={loaderRef} size={'large'}/>
      </View>

      <View ref={contentRef} style={styles.Container}>

        {/* FIXME: Add a blur background in TourneyHeader. */}

        <TourneyHeader tourneyDetails={tourneyDetails} isAddOnAvailable={isAddOnAvailable} gameLevel={gameLevel}/>

        <View style={styles.BottomContainer}>
          <CustomisedTabBar
            onTabPress={onTabPress}
            state={{
              routes: [
                { name: 'Ranking' },
                { name: 'Prize' },
                { name: 'Tables' },
                { name: 'Blinds' },
              ]
            }}
            tabs={[
              { Tab: RankingList, props: { isBounty: tourneyDetails?.isBounty, playerEntriesList } },
              { Tab: PrizeList, props: { prizeList, winnerList } },
              { Tab: TableList, props: { tableList, onTablePress } },
              { Tab: BlindList, props: { stakeDetails } }
            ]}
          />
        </View>
      </View>
    </SwipeModal>
  )
}))
