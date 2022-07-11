import React, { useCallback, useEffect } from 'react'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { useStores } from '@models'
import { CustomImage, CustomTouchableOpacity } from '@components'
import { AppHaptics, Device, images, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { LeaderboardGameType } from '@constants'

import { PokerTableView } from '../../../../../models/poker-tables/poker-table-view'
import { SharedComponentsRef } from '../../../poker-table-main/import/use-game-shared-components'

import { styles } from './table-leaderboard-button.styles'

interface TableTopUpProps {
  table: PokerTableView
  sharedComponents : SharedComponentsRef
  gameState: any
}

export const TableLeaderboardButton: React.FunctionComponent<TableTopUpProps> = observer((props) => {
  const store = useStores()
  const navigation = useNavigation()

  const { gameState, table } = props

  const fetchLeaderBoardData = async () =>{
    const data = await store.LeaderboardStore.fetchLeaderBoardData(table, gameState?.state?.gameBigBlind)
    const { paidPlaces, userRank, promotionType } = data
    if(userRank){
      table.c.fireAnimationEvent('table-details-show-leaderboard-data', {
        paidPlaces,
        userRank,
        promotionType,
      })
    }
    return data
  }
  
  const handleOpenLeaderboard = useCallback(async() => {
    trackCustomEventFirebase(TRACK_EVENTS.GAME_LEADERBOARD_SHORTCUT_CLICKED, store.AuthStore,
      {
        miniGameTypeId: table?.gameId,
        bigBlind: gameState.state?.gameBigBlind,
        gameNumberOfSeats: gameState.state?.gameNumberOfSeats,
        isFreeRollTourney: gameState.state?.isFreeRollTourney,
        isPracticeGame: gameState.state?.isPracticeGame,
        isPrivateTable: gameState.state?.isPrivateTable,
        isSng: gameState.state?.isSng,
        isTournament: gameState.state?.isTourney
      },
    )
    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
    const leaderboardData = await fetchLeaderBoardData()
    if (leaderboardData?.leaderboardId) {
      const { leaderboardId } = leaderboardData
      navigation.navigate('LeaderboardInfo', {
        gameType: gameState.state?.isTourney ? 'tournament' : 'cash',
        startingIn: 'Active Now',
        isIntervalActive: true,
        isAfterStartTime: true,
        leaderBoardFinished: false,
        overrideParams: [{ key: 'leaderboard_id', value: leaderboardId }],
        goBackRoute: 'PokerTableMain'
      })

    } else {
      navigation.navigate('Leaderboards', {
        screen: 'Cash',
        goBackRouteParams: { openTableIds: null },
        goBackRoute: 'PokerTableMain',
      })
    }
  }, [table])

  if (!Device.isFull || gameState.state?.isTourney || table.isTableClosed) {
    return null
  } else {
    return (
      <CustomTouchableOpacity style={styles.TableLeaderboardButton} onPress={handleOpenLeaderboard}>
        <CustomImage source={images['image_table_leaderboard_icon']} style={styles.LeaderboardIcon} />
      </CustomTouchableOpacity>
    )
  }

})
