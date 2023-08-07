import React, { forwardRef, memo, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { View } from 'react-native'

import { ModalType, SwipeModal } from '@components'

import { styles } from './poker-modal-leaderboard.styles'
import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'
import { LeaderboardInfoType2 } from '../../../../screens/drawer-leaderboard/leaderboard-info-type2'
interface PokerModalLeaderboardProps {
  componentsRef: SharedComponentsRef
}

export const PokerModalLeaderboard = forwardRef((props: PokerModalLeaderboardProps, ref) => {

  const leaderboardModalRef = useRef(null)

  const [leaderboardData, setLeaderboardData] = useState<any>({})
  const [gameStateData, setGameState] = useState<any>({})

  const { leaderboardId, groupId } = leaderboardData || {}

  const hide = () => {
    setLeaderboardData({})
    setGameState({})
    leaderboardModalRef.current?.hide()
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
      modalType={ModalType.ANIMATED}
    >
      <View style={styles.LeaderboardContainer}>
        {leaderboardId ? (
          <LeaderboardInfoType2
            gameType={gameStateData?.isTourney ? 'tournament' : 'cash'}
            groupId={groupId}
            startDate={leaderboardData?.startDate * 1000}
            overrideParams={[{ key: 'leaderboard_id', value: leaderboardId }]}
            closeModal={hide}
          />
        ) : null}
      </View>
    </SwipeModal>
  )
})
