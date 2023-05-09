import React, { useEffect, useState } from 'react'
import { View } from 'react-native'
import { useTheme } from '@theme'
import { CustomText, ScreenHeader } from '@components'
import { useStores } from '@models'
import { makeStyles } from './pusher-leaderboard.styles'
import { PubSubServiceAdapter } from '@services'
import { PUSHER_LEADERBOARD_CONSTANTS } from '@constants'

export const PusherLeaderboard = () => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const userId = store.AuthStore.userId
  const [leaderboardPoints, setLeaderboardPoints] = useState(0)
  const [leaderboardRank, setLeaderboardRank] = useState(0)

  const consumeEvent = (event) => {
    console.log(event)
  }

  const PusherEvents = [
    {
      eventName: PUSHER_LEADERBOARD_CONSTANTS.PUSHER_LB_RANK_EVENT,
      callback: consumeEvent
    },
    {
      eventName: PUSHER_LEADERBOARD_CONSTANTS.PUSHER_LB_STATS,
      callback: consumeEvent
    }
  ]

  const PusherTriggers = [
    {
      eventName: PUSHER_LEADERBOARD_CONSTANTS.PUSHER_LB_GET_RANK_EVENT,
      payload: {}
    },
    {
      eventName: PUSHER_LEADERBOARD_CONSTANTS.PUSHER_LB_GET_ALL_ACTIVE_LB,
      payload: {}
    },
  ]

  const onSuccess = () => {
    const service = PubSubServiceAdapter.getInstance('pusher')
    service.triggerEvents(PusherTriggers)
    service.subscribeEvents(PusherEvents)
  }
  const onError = () => {
    console.log('Subscription did not work.')
  }

  useEffect(() => {
    let service
    (async () => {
      service = PubSubServiceAdapter.getInstance('pusher')
      await service.subscribeChannel(`private-${userId}`, onSuccess, onError)
    })()
    return () => {
      service.unsubscribeChannel(`private-${userId}`)
    }
  }, [])
  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Pusher Leaderboard'} containerStyle={styles.HeaderStyle} titleColor={colors.headerTitleColor} isModal={false} />
      <View style={styles.ScoreContainer}>
        <CustomText style={styles.ScoreHeader}>Leaderboard Rank and Points Data</CustomText>
        <CustomText style={styles.Score}>{`Leaderboard Points: ${leaderboardPoints}`}</CustomText>
        <CustomText style={styles.Score}>{`Leaderboard Rank: ${leaderboardRank}`}</CustomText>
      </View>
    </View>
  )
}
