import React from 'react'
import { CustomView, CustomFastText, CustomImage, CustomPressable, TooltipWithBottomsheet, CustomText } from '@components'
import { observer } from 'mobx-react-lite'
import { styles } from './refree-reward-card.styles'
import { useNavigation } from '@react-navigation/native'
import { trackEventCleverTap, images, TRACK_EVENTS, convertNumberToCommasKLC } from '@utils'
import { useStores } from '@models'
import { translate } from '@translate'
import { RAF_PLOTLINE_TEST_ID } from '@constants'
import { colors } from '@theme'
import { getImage } from '@assets'

interface RefreeRewardCardProps {
  hasEarnings: boolean
  rewardValue?: number
  dailyEarnings: number
}

export const RefreeRewardCard: React.FC<RefreeRewardCardProps> = observer((props) => {
  const store = useStores()
  const info = store.AppStaticConfigStore?.rafConfig?.info || {}
  const { rewardValue, hasEarnings, dailyEarnings } = props
  const dailyEarningsKLC = convertNumberToCommasKLC(dailyEarnings, true, true, true, false, true)
  const navigation = useNavigation()
  const onPress = () => {

    try {
      trackEventCleverTap(
        TRACK_EVENTS.RAF_PLAY_NOW_BUTTON_CLICKED,
        store.AuthStore,
        {
          screenName: store.NavigationState.currentRouteName || ''
        },
        true,
        true
      )
    } catch (error) {

    }
    navigation.navigate('HomeCashGames')
  }
  return (
    <CustomView style={styles.Container} >
      <CustomImage
        source={hasEarnings ? images.image_daily_reward_refree : images.image_reward_refree}
        style={styles.InfoGraphics}
      />

      <CustomView style={styles.RewardContainer}>
        {
          !hasEarnings ?
            <>
              <CustomText style={styles.RewardsTitle}>{ `${translate('referAndEarn.hitTable')} `}
                {<TooltipWithBottomsheet
                  header={info?.hitTheTables?.title}
                  message={info?.hitTheTables?.description}
                  imageSource={getImage('image_raf_info_banner')}
                  iconColor={colors.palette.grayBE}
                  iconSize={12}
                />}
              </CustomText>
              <CustomText style={styles.RewardsAmountText}>
                {`${rewardValue}% `}<CustomText style={styles.RewardsBannerText}>{translate('referAndEarn.rewardsReferedBy')}</CustomText>
              </CustomText>
            </>
            :
            <>
              <CustomText style={styles.RewardsTitle}>{ translate('referAndEarn.todayReward')}</CustomText>
              <CustomText style={styles.RewardsAmountText}>
                <CustomText style={styles.RewardsBannerText}>{`₹${dailyEarningsKLC}`}</CustomText>
              </CustomText>
            </>
        }
      </CustomView>

      <CustomPressable testID={RAF_PLOTLINE_TEST_ID.PLAY_NOW} style={styles.Button} onPress={onPress}>
        <CustomFastText style={styles.ButtonLabel}>{translate('referAndEarn.playNow')}</CustomFastText>
      </CustomPressable>
    </CustomView>
  )
})
