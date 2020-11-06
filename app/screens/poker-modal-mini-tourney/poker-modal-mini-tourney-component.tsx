import React, { forwardRef, FunctionComponent as Component, memo, useImperativeHandle, useRef } from 'react'
import { InteractionManager, View } from 'react-native'
import { TourneyHeader } from './components/tourney-header/tourney-header'
import { styles } from './poker-modal-mini-tourney.styles'
import { colors } from '@theme'
import { useStores } from '@models'
import { Device } from '@utils'
import { PrizeList } from './components/prize-list/prize-list'
import { RankingList } from './components/ranking-list/ranking-list'
import { TableList } from './components/table-list/table-list'
import { BlindList } from './components/blind-list/blind-list'
import { PokerModalMiniTourneyProps } from './poker-modal-mini-tourney.props'
import { useFocusEffect } from '@react-navigation/native'
import { SwipeModal } from '@components'
import { CustomisedTabBar } from './components/tab/tab'
import { HandDetail, HandSummary } from '../poker-modal-hand-history/components'

const tournamentId = 411670
const serverId = 3
const gameType = 2
const serverUrl = 'prodtour3.pokerbaazi.com:80'

export const PokerModalMiniTourneyComponent = memo(forwardRef((props: PokerModalMiniTourneyProps, ref) => {
  const { visible, onCloseModal } = props
  const store = useStores()
  const unsubscribe = useRef(null)
  const MainTourneyDetails = store.HomeTourneysDetails
  const getTourneyDetails = MainTourneyDetails.getTourneyDetails
  const pokerMiniTourneyModalRef = useRef(null)

  useImperativeHandle(ref, () => ({
    show: pokerMiniTourneyModalRef.current.show,
    hide: pokerMiniTourneyModalRef.current.hide,
  }))

  useFocusEffect(() => {
    if (props.visible) {
      const task = InteractionManager.runAfterInteractions(async () => {
        unsubscribe.current = await getTourneyDetails(tournamentId, serverId, gameType, serverUrl)
      })

      return () => {
        task.cancel()
        if (unsubscribe.current) {
          unsubscribe.current()
        }
      }
    }
    return undefined
  })

  return (
    <SwipeModal
      ref = {pokerMiniTourneyModalRef}
      isVisible={visible}
      onBackdropPress={onCloseModal}
      onModalHide={onCloseModal}
      showHeader={false}
      animatedContainerStyle={{ flex: 0.75 }}
      containerStyle={{ flex: 1, flexDirection: 'row', justifyContent: 'flex-end' }}
      contentContainerStyle={{ flex: 1 }}
    >
      <TourneyHeader />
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
            { Tab: RankingList, props: { } },
            { Tab: PrizeList, props: { } },
            { Tab: TableList, props: { } },
            { Tab: BlindList, props: { } },
          ]}
        />
      </View>
    </SwipeModal>
  )
}))
