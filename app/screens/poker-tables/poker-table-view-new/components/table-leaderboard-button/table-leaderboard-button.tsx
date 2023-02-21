import React, { useCallback } from 'react'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { useStores } from '@models'
import { CustomImage, CustomTouchableOpacity } from '@components'
import { AppHaptics, Device, images, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'

import { PokerTableView } from '../../../../../models/poker-tables/poker-table-view'
import { SharedComponentsRef } from '../../../poker-table-main/import/use-game-shared-components'

import { styles } from './table-leaderboard-button.styles'

interface TableTopUpProps {
  table: PokerTableView
  sharedComponents : SharedComponentsRef
}

export const TableLeaderboardButton: React.FunctionComponent<TableTopUpProps> = observer((props) => {
  const store = useStores()
  const navigation = useNavigation()

  const { table, sharedComponents } = props

  const handleOpenLeaderboard = useCallback(async() => {
    const { gameState } = table.c
    trackCustomEventFirebase(TRACK_EVENTS.GAME_LEADERBOARD_SHORTCUT_CLICKED, store.AuthStore,
      {
        miniGameTypeId: table?.gameId,
        bigBlind: gameState?.gameBigBlind,
        gameNumberOfSeats: gameState?.gameNumberOfSeats,
        isFreeRollTourney: gameState?.isFreeRollTourney,
        isPracticeGame: gameState?.isPracticeGame,
        isPrivateTable: gameState?.isPrivateTable,
        isSng: gameState?.isSng,
        isTournament: gameState?.isTourney
      },
    )
    
    
    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
    const leaderboardData = await store.LeaderboardStore.fetchTableLeaderBoardData(table?.gameId, gameState?.gameBigBlind)

    //  If leaderboard api fails, do not navigate when user clicks leaderboard button
    // if (!leaderboardData.success) {
    //   return
    // }

    console.log(leaderboardData, gameState)
    if (leaderboardData?.leaderboardId) {
      sharedComponents?.leaderboard?.current?.show(leaderboardData, gameState)
    } else {
      navigation.navigate('Leaderboards', {
        screen: 'Cash',
        goBackRouteParams: { openTableIds: null },
        goBackRoute: 'PokerTableMain',
      })
    }
  }, [table])

  if (!Device.isFull || table.isTourney || table.isTableClosed || table.isTutorial || table.isTableAllInFold || table.isPracticeTable) {
    return null
  } else {
    return (
      <CustomTouchableOpacity style={styles.TableLeaderboardButton} onPress={handleOpenLeaderboard}>
        <CustomImage source={images['image_table_leaderboard_icon']} style={styles.LeaderboardIcon} />
      </CustomTouchableOpacity>
    )
  }

})
