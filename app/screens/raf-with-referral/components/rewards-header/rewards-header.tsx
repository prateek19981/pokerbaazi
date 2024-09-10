import React from 'react'
import { useNavigation } from '@react-navigation/native'
import { useStores } from '@models'
import { CustomFastText, CustomImage, CustomLinearGradient, CustomTouchableOpacity, CustomView, Icon, TooltipWithBottomsheet } from '@components'
import { convertNumberToCommasKLC, images, trackEventCleverTap, TRACK_EVENTS } from '@utils'
import { gradientColors, styles } from './rewards-header.styles'
import { translate } from '@translate'
import { colors } from '@theme'
import { RAF_PLOTLINE_TEST_ID, TransactionType } from '@constants'
import { getImage } from '@assets'

export const RewardsHeader = (props: {totalEarnings: number; tooltipInfo: {title: string; description: string}}) => {
  const store = useStores()
  const navigation = useNavigation()
  const {
    totalEarnings,
    tooltipInfo
  } = props
  const rewardValue = `${translate('common.rupee')}${convertNumberToCommasKLC(totalEarnings, true, true, true, false, true)}`
  const onEarningPress = () => {
    try {
      trackEventCleverTap(
        TRACK_EVENTS.RAF_TOTAL_EARNINGS_CLICKED,
        store.AuthStore,
        {
          screenName: store.NavigationState.currentRouteName || ''
        },
        true,
        true
      )
    } catch (error) {
    }
    navigation.navigate('CashierTransactions', { tab: TransactionType.ALL })
  }

  return (
    <CustomView style={styles.RewardGradientContainer}>
      <CustomLinearGradient colors={gradientColors} style={styles.GradientContainer}>
        <CustomView style={styles.RewardAndImageContainer}>
          <CustomView testID={RAF_PLOTLINE_TEST_ID.TOTAL_EARNING} style={styles.RewardIconContainer}>
            <CustomImage source={images.image_reward_icon} style={styles.Icon} />
            <CustomView style={styles.RewardValueAndInfoContainer}>
              <CustomView style={styles.RewardValueContainer}>
                <CustomFastText style={styles.RewardValue}>{rewardValue}</CustomFastText>
                <TooltipWithBottomsheet
                  header={tooltipInfo?.title}
                  message={tooltipInfo?.description}
                  imageSource={getImage('image_raf_info_banner')}
                  iconColor={colors.palette.white}
                />
              </CustomView>
              <CustomTouchableOpacity activeOpacity={1} style={styles.EarningsContainer} onPress={onEarningPress}>
                <CustomFastText style={styles.EarningText}>{translate('referAndEarn.totalEarnings')}</CustomFastText>
                <CustomView style={styles.ForwardIconContainer}>
                  <Icon name={'ios-arrow-forward'} color={colors.palette.white} size={9} />
                </CustomView>
              </CustomTouchableOpacity>
            </CustomView>
          </CustomView>
          <CustomImage source={images.image_friends} style={styles.Image} resizeMode='stretch' />
        </CustomView>
      </CustomLinearGradient>
    </CustomView>
  )
}
