import React, { useEffect, useState, useRef } from 'react'
import { observer } from 'mobx-react-lite'
import {
  CustomImage,
  CustomImageBackground,
  CustomFastText,
  CustomView,
  LoadProgress, ScreenHeader
} from '@components'
import { convertNumberToCommasKLC, images } from '@utils'
import { translate } from '@translate'
import { useStores } from '@models'
import { styles } from './missions.styles'
import { MissionsTopNavigator } from '../../navigation/missions-navigator'

export const Missions = observer(() => {
  const [isLoading, setIsLoading] = useState(false)
  const store = useStores()
  const { rewardInfo = {} } = store.MissionsStore.activeMissions
  const { totalEarnedCoins = 0 } = rewardInfo || {}

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      await store.MissionsStore.fetchActiveMissions()
      await store.MissionsStore.fetchRewardsWonForMissions()
      setIsLoading(false)
    })()
  }, [])

  return (
    <CustomView style={styles.Container}>
      {isLoading
        ? (
          <LoadProgress visible />
        )
        : (
          <>
            <CustomView style={styles.MissionsBackground}>
              <CustomImageBackground
                source={images.image_missions_screen_bg}
                style={styles.ImageStyle}
                resizeMode={'cover'}
              >
                <ScreenHeader title={'Task Reward'} containerStyle={styles.Header} />
                <CustomView style={styles.ImageContainer}>
                  <CustomImageBackground resizeMode={'cover'} source={images.image_missions_rewards_bg} style={styles.RewardContainer}>
                    <CustomView>
                      <CustomFastText style={styles.Amount}>{`\u20B9${convertNumberToCommasKLC(totalEarnedCoins, false, true, false, true)}`}</CustomFastText>
                      <CustomFastText style={styles.EarnedText}>{translate('missions.totalCashEarned')}</CustomFastText>
                    </CustomView>
                    <CustomImage source={images.image_missions_target_icon} height={72} width={72} />
                  </CustomImageBackground>
                </CustomView>
              </CustomImageBackground>
            </CustomView>
            <MissionsTopNavigator />
          </>
        )}
    </CustomView>
  )
})
