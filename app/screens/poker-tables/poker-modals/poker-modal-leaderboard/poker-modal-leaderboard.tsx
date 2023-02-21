import React, { forwardRef, memo, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { View } from 'react-native'

import { CustomText, CustomTextInput, CustomTouchableOpacity, SwipeModal } from '@components'
import { useStores } from '@models'
import { convertNumberToCommasKLC } from '@utils'
import { SNACKBAR_STATUS } from '@constants'

import { PokerTableView } from '../../../../models/poker-tables/poker-table-view'

import { styles } from './poker-modal-leaderboard.styles'
import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'
import { colors } from '@theme'
import { LeaderboardInfoType2 } from '../../../../screens/drawer-leaderboard/leaderboard-info-type2'

interface PokerModalLeaderboardProps {
  componentsRef: SharedComponentsRef
}

export const PokerModalLeaderboard = 
  forwardRef((props: PokerModalLeaderboardProps, ref) => {
    const { componentsRef } = props

    const store = useStores()
    const leaderboardModalRef = useRef(null)
    const leaderboardDataRef = useRef({})
    const gameStateRef = useRef({})

    const [leaderboardData, setLeaderboardData] = useState({})
    const [gameStateData, setGameState] = useState({})

    const { promotionType, leaderboardId, groupId, paidPlaces, userRank, promotionName, selectedPromotionIndex } =
    leaderboardData || {}

    const hide = () => {
      leaderboardModalRef.current?.hide()
    }

    const addOn = async () => {
      hide()
    }

    const show = (data, gameState) => {
    //   leaderboardDataRef.current = data
    //   gameStateRef.current = gameState
      setLeaderboardData(data)
      setGameState(gameState)
      leaderboardModalRef.current?.show()
      //  const { promotionType, leaderboardId, groupId, paidPlaces, userRank, promotionName, selectedPromotionIndex } = leaderboardDataRef.current || {}
      //  navigation.navigate('LeaderboardInfo', {
      //    gameType: gameState?.isTourney ? 'tournament' : 'cash',
      //    startingIn: 'Active Now',
      //    isIntervalActive: true,
      //    isAfterStartTime: true,
      //    leaderBoardFinished: false,
      //    goBackRoute: 'PokerTableMain',
      //    groupId,
      //    promotionType,
      //    selectedPromotionIndex,
      //    overrideParams: [{ key: 'leaderboard_id', value: leaderboardId }],
      //  })
      //  if (userRank) {
      //    table.c.fireAnimationEvent('table-details-show-leaderboard-data', {
      //      paidPlaces,
      //      userRank,
      //      promotionName,
      //    })
      //  }
    }

    useImperativeHandle(ref, () => ({ show, hide }))

    console.log("Leaderboard : ", leaderboardId)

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
        <View style={{ flex: 1 }}>
         {leaderboardId ? <LeaderboardInfoType2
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
          /> : null
         }
        </View>
      </SwipeModal>
    )
  })
 