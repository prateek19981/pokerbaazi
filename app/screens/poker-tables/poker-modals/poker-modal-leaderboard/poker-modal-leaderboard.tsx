import React, { forwardRef, memo, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { View } from 'react-native'

import { SwipeModal } from '@components'
import { useStores } from '@models'

import { styles } from './poker-modal-leaderboard.styles'
import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'
import { LeaderboardInfoType2 } from '../../../../screens/drawer-leaderboard/leaderboard-info-type2'
interface PokerModalLeaderboardProps {
  componentsRef: SharedComponentsRef
}

export const PokerModalLeaderboard = forwardRef((props: PokerModalLeaderboardProps, ref) => {
  const { componentsRef } = props

  const store = useStores()
  const leaderboardModalRef = useRef(null)
  const leaderboardDataRef = useRef({})
  const gameStateRef = useRef({})

  const [leaderboardData, setLeaderboardData] = useState({})
  const [gameStateData, setGameState] = useState({})

  const { promotionType, leaderboardId, groupId, paidPlaces, userRank, promotionName, selectedPromotionIndex, stakesGroup, gameFormat } = leaderboardData || {}

  const hide = () => {
    setLeaderboardData({})
    setGameState({})
    leaderboardModalRef.current?.hide()
  }

  const addOn = async () => {
    hide()
  }

  const show = (data, gameState) => {
    setLeaderboardData(data)
    setGameState(gameState)
    leaderboardModalRef.current?.show()
  }

  useImperativeHandle(ref, () => ({ show, hide }))

  return (
    <SwipeModal
      tag={'PokerModalLeaderboard'}
      ref={leaderboardModalRef}
      onBackdropPress={hide}
      horizontal={true}
      slideDirection={'right'}
      animationOffset={-150}
      animationInDuration={250}
      animationOutDuration={250}
      showHeader={false}
      lazy={true}
      modalStyle={styles.Modal}
      containerStyle={styles.ModalContainer}
      contentContainerStyle={styles.MainContainer}
      onModalHide={hide}
    >
      <View style={styles.LeaderboardContainer}>
        {leaderboardId ? (
          <LeaderboardInfoType2
            gameType={gameStateData?.isTourney ? 'tournament' : 'cash'}
            startingIn={'Active Now'}
            isIntervalActive={true}
            isAfterStartTime={true}
            leaderBoardFinished={false}
            goBackRoute="PokerTableMain"
            groupId={groupId}
            promotionType={promotionType}
            selectedPromotionIndex={selectedPromotionIndex}
            overrideParams={[{ key: 'leaderboard_id', value: leaderboardId }]}
            stakesGroup={stakesGroup}
            gameFormat={gameFormat}
          />
        ) : null}
      </View>
    </SwipeModal>
  )
})
