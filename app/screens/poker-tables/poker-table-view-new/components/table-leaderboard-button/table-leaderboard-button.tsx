import React, { useCallback } from 'react'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'
import { Pressable } from 'react-native'

import { useStores } from '@models'
import { CustomFastImage } from '../../../../../components/custom-fast-image'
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

    const data = await store.LeaderboardStore.fetchLeaderboardForTable(table?.gameType, gameState?.state?.gameBigBlind)

    if (data?.leaderboardId) {
      const { leaderboardId, groupId } = data
      await store.LeaderboardStore.fetchLeaderboardData('gameTable', LeaderboardGameType.Cash)

      const cashPromotion = store.LeaderboardStore.cashData.find(promotion => promotion.leaderboardGroup.find(group => group.id === groupId))
      store.LeaderboardStore.updateCashPromotion(cashPromotion)
      store.LeaderboardStore.setHeaderOnClick(groupId)
      store.LeaderboardStore.updateCashListData(cashPromotion.leaderboardGroup)

      store.LeaderboardStore.updateLeaderboardTypeDetails('cash')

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
      <Pressable style={styles.TableLeaderboardButton} onPress={handleOpenLeaderboard}>
        <CustomFastImage source={images['image_table_leaderboard_icon']} style={styles.LeaderboardIcon} />
      </Pressable>
    )
  }

})
