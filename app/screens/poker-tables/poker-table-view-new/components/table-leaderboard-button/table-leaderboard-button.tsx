import React, { useCallback } from 'react'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { useStores } from '@models'
import { CustomImage, CustomTouchableOpacity } from '@components'
import { AppHaptics, Device, images, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'

import { PokerTableView } from '../../../../../models/poker-tables/poker-table-view'
import { SharedComponentsRef } from '../../../poker-table-main/import/use-game-shared-components'

import { styles } from './table-leaderboard-button.styles'
import { SnackbarStatus } from '@constants'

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
    if (!leaderboardData.success) {
      store.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: 'emptyStateMessages.leaderboardNotAvailable' })
      return
    }

    if (leaderboardData?.leaderboardId) {
      const { promotionType, leaderboardId, groupId, paidPlaces, userRank, promotionName, selectedPromotionIndex } = leaderboardData || {}
      navigation.navigate('LeaderboardInfo', {
        gameType: gameState?.isTourney ? 'tournament' : 'cash',
        startingIn: 'Active Now',
        isIntervalActive: true,
        isAfterStartTime: true,
        leaderBoardFinished: false,
        goBackRoute: 'PokerTableMain',
        groupId,
        promotionType,
        selectedPromotionIndex,
        overrideParams: [{ key: 'leaderboard_id', value: leaderboardId }],
      })
      if (userRank) {
        table.c.fireAnimationEvent('table-details-show-leaderboard-data', {
          paidPlaces,
          userRank,
          promotionName,
        })
      }
    } else {
      navigation.navigate('Leaderboards', {
        screen: 'Cash',
        goBackRouteParams: { openTableIds: null },
        goBackRoute: 'PokerTableMain',
      })
    }
  }, [table])

  if (!Device.isFull || table.isTourney || table.isTableClosed || table.isTutorial) {
    return null
  } else {
    return (
      <CustomTouchableOpacity style={styles.TableLeaderboardButton} onPress={handleOpenLeaderboard}>
        <CustomImage source={images['image_table_leaderboard_icon']} style={styles.LeaderboardIcon} />
      </CustomTouchableOpacity>
    )
  }

})
