import React, { useCallback, useEffect, useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { useStores } from '@models'
import { CircularProgress, CustomImage, CustomTouchableOpacity } from '@components'
import { AppHaptics, Device, images, TRACK_EVENTS, trackCustomEventFirebase, getCountDownTime } from '@utils'

import { PokerTableView } from '../../../../../models/poker-tables/poker-table-view'
import { SharedComponentsRef } from '../../../poker-table-main/import/use-game-shared-components'

import { styles } from './table-leaderboard-button.styles'
import { colors } from '@theme'
import { Easing } from 'react-native-reanimated'

interface TableTopUpProps {
  table: PokerTableView
  sharedComponents: SharedComponentsRef
}

export const TableLeaderboardButton: React.FunctionComponent<TableTopUpProps> = observer((props) => {
  const store = useStores()
  const navigation = useNavigation()
  const circleRef = useRef(null)
  const [leaderboardData, setLeaderboardData] = useState({})

  const { table, sharedComponents } = props
  const { gameState } = table.c

  useEffect(() => {
    setTimeout(async() => {
      const leaderboardData = await store.LeaderboardStore.fetchTableLeaderBoardData(table?.gameId, gameState?.gameBigBlind)
      const { selectedPromotionIndex, groupId } = leaderboardData
      const leaderBoardFinished = false
      const gameType = gameState?.isTourney ? 'tournament' : 'cash'
      const leaderboardTypeDetails = store.LeaderboardStore.getLeaderboardTypeDetails(gameType, selectedPromotionIndex, groupId, leaderBoardFinished)
      const endTime = parseInt(leaderboardTypeDetails.intervals[0].endTime.substring(0, 2))
      const startTime = parseInt(leaderboardTypeDetails.intervals[0].startTime.substring(0, 2))
      const max = (endTime - startTime)
      const maxMin = max * 60
      const currentMin = new Date().getMinutes()
      const percent = ((maxMin - currentMin) / maxMin) * 100
      setLeaderboardData(leaderboardData)
      circleRef.current?.animate(parseInt(percent) || 0, 1, Easing.linear)
    }, 2000)
  }, [])

  const handleOpenLeaderboard = useCallback(async () => {
    trackCustomEventFirebase(TRACK_EVENTS.GAME_LEADERBOARD_SHORTCUT_CLICKED, store.AuthStore, {
      miniGameTypeId: table?.gameId,
      bigBlind: gameState?.gameBigBlind,
      gameNumberOfSeats: gameState?.gameNumberOfSeats,
      isFreeRollTourney: gameState?.isFreeRollTourney,
      isPracticeGame: gameState?.isPracticeGame,
      isPrivateTable: gameState?.isPrivateTable,
      isSng: gameState?.isSng,
      isTournament: gameState?.isTourney,
    })

    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
    // const leaderboardData = await store.LeaderboardStore.fetchTableLeaderBoardData(table?.gameId, gameState?.gameBigBlind)

    //  If leaderboard api fails, do not navigate when user clicks leaderboard button
    // if (!leaderboardData.success) {
    //   return
    // }

    if (leaderboardDataRef.current?.leaderboardId) {
      sharedComponents?.leaderboard?.current?.show(leaderboardDataRef.current, gameState)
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
        {leaderboardData?.leaderboardId ? <CircularProgress
              ref={circleRef}
              size={26}
              width={3}
              maxValue={100}
              style={styles.CircleProgress}
              tintColor={colors.palette.yellow42}
              backgroundColor={colors.palette.black18}
            /> : null
        }
      </CustomTouchableOpacity>
    )
  }
})
