import React, { useCallback, useEffect, useRef } from 'react'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { useStores } from '@models'
import { CustomImage, CustomTouchableOpacity } from '@components'
import { AppHaptics, Device, images, TRACK_EVENTS, trackCustomEvent } from '@utils'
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
  const fetchLeaderBoardData = async (showLeaderboardData = false) =>{
    const data = await store.LeaderboardStore.fetchLeaderboardForTable(table?.gameType, gameState?.state?.gameBigBlind)

    if(data) {
      const { groupId } = data
      await store.LeaderboardStore.fetchLeaderboardData('gameTable', LeaderboardGameType.Cash)
      
      const cashPromotion = store.LeaderboardStore.cashData.find(promotion => promotion.leaderboardGroup.find(group => group.id === groupId))
      store.LeaderboardStore.updateCashPromotion(cashPromotion)
      store.LeaderboardStore.setHeaderOnClick(groupId)
      store.LeaderboardStore.updateCashListData(cashPromotion.leaderboardGroup)
      store.LeaderboardStore.updateLeaderboardTypeDetails('cash')
      
      if(showLeaderboardData){
        const leaderboard = cashPromotion?.leaderboardGroup?.find(group => group.id === groupId) || {}
        const { paidPlaces, userData } = leaderboard
        const promotionType = store.LeaderboardStore.selectedCashPromotion?.promotionType?.replace('_',' ')
        
        table.c.fireAnimationEvent('table-details-show-leaderboard-data', {
          paidPlaces: paidPlaces || 0,
          userRank: userData?.rank || 0,
          promotionType: promotionType || '',
        })
      }
    }
    return data
  }
  
  useEffect(()=>{
    if(table.initialized && !table.blocksReady){
      fetchLeaderBoardData(true)
    }
  },[table.initialized, table.blocksReady])

  const handleOpenLeaderboard = useCallback(async() => {
    trackCustomEvent(TRACK_EVENTS.GAME_LEADERBOARD_SHORTCUT_CLICKED, store.AuthStore,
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
