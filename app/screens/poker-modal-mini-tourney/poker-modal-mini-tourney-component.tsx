import React, { forwardRef, FunctionComponent as Component, memo, useImperativeHandle, useRef } from 'react'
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

export const PokerModalMiniTourneyComponent = memo(forwardRef((props: PokerModalMiniTourneyProps, ref) => {
  const { data, stakeDetails, onTablePress, paidPlayers, isAddOnAvailable } = props
  const store = useStores()
  const unsubscribe = useRef(null)
  const pokerMiniTourneyModalRef = useRef(null)
  const loaderRef = useRef<View>(null)
  const contentRef = useRef<View>(null)

  const {
    tourneyDetails,
    playerEntriesList,
    tableList,
    prizeList,
    winnerList
  } = data || { }

  const toggleLoader = useRef((show: boolean) => {
    if (show) {
      loaderRef.current && loaderRef.current.setNativeProps({ display: 'flex' })
      contentRef.current && contentRef.current.setNativeProps({ display: 'none' })
    } else {
      contentRef.current && contentRef.current.setNativeProps({ display: 'flex' })
      loaderRef.current && loaderRef.current.setNativeProps({ display: 'none' })
    }
  }).current

  useImperativeHandle(ref, () => ({
    show: pokerMiniTourneyModalRef.current.show,
    hide: pokerMiniTourneyModalRef.current.hide,
    toggleLoader
  }))

  return (
    <SwipeModal
      ref = {pokerMiniTourneyModalRef}
      tag={'PokerTourneyLobby'}
      onBackdropPress={() => store.PokerTables.setShowMiniTourneyLobby(false)}
      onModalHide={() => store.PokerTables.setShowMiniTourneyLobby(false)}
      showHeader={false}
      horizontal={true}
      slideDirection={'right'}
      animationOffset={-200}
      animationDuration={300}
      animatedContainerStyle={styles.ModalContainer}
      contentContainerStyle={styles.ModalContainer}
    >

      <View ref={loaderRef} style={styles.LoaderContainer}><ActivityIndicator size={'large'}/></View>

      <View ref={contentRef} style={styles.Container}>

        {/* FIXME: Add a blur background in TourneyHeader. */}

        <TourneyHeader tourneyDetails={tourneyDetails} paidPlayers={paidPlayers} isAddOnAvailable={isAddOnAvailable}/>

        <View style={styles.BottomContainer}>
          <CustomisedTabBar
            onTabPress={() => {}}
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
