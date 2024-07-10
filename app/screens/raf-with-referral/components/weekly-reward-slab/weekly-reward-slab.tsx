import React from 'react'
import { CustomImage, CustomView, CustomFastText, Icon, DoubleDeckerCard, TooltipWithBottomsheet } from '@components'
import { translate } from '@translate'
import { styles } from './weekly-reward-slab.styles'
import { colors } from '@theme'
import { CustomDashed } from '../custom-dashed'
import { Device, convertNumberToCommasKLC, images } from '@utils'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { RAF_PLOTLINE_TEST_ID } from '@constants'
import { getImage } from '@assets'
export const WeeklyRewardSlab = observer(() => {
  const store = useStores()
  const {
    totalEarnings,
    weeklyTotalEarnings,
    currentReward,
    targetReward,
    bonusPercent,
    lifetimeEarningLimitReached,
    maxEarningLimit
  } = store?.ReferralStore || {}
  const info = store.AppStaticConfigStore?.rafConfig?.info || {}
  const isMaxSlabReached = currentReward && !targetReward
  const lastWeekEarnedValue = (weeklyTotalEarnings && totalEarnings)
    ? `${translate(`common.rupee`)}${weeklyTotalEarnings} @${bonusPercent}%`
    : `${translate(`common.rupee`)}0`

  const progressInfo = translate(isMaxSlabReached ? `referAndEarn.bringMore&GetReward` : `referAndEarn.bringMore&Upgrade`)
  if (lifetimeEarningLimitReached)  {
    return(
      <CustomView style={styles.MaxLimitTextContainer}>
          <CustomFastText style= {styles.MaxLimitText}>{translate(`referAndEarn.expiredBenefits`)}{convertNumberToCommasKLC(maxEarningLimit,true,true)}</CustomFastText>
        </CustomView>
    ) 
  }
  if (!currentReward) { // 0 active referral case.
    return null
  }
  return (
    <CustomView testID={RAF_PLOTLINE_TEST_ID.REWARD_SLAB_REFERRALS} style={styles.Container}>
      <CustomView style={styles.TitleContainer}>
        <CustomFastText style={styles.TitleSlabStyle}>{translate(`referAndEarn.weeklyRewardSlabs`)}</CustomFastText>
        <TooltipWithBottomsheet
            header={info?.myReferralRewardSlab?.title}
            message={info?.myReferralRewardSlab?.description}
            imageSource={getImage('image_raf_info_banner')}
            iconColor={colors.palette.blue04}
          />
      </CustomView>
        <DoubleDeckerCard
          topContainerComponent={
            <CustomView style={styles.RewardsProgressHeadingContainer}>
              <CustomFastText style={styles.LastWeekEarnedText}>
                {translate(`referAndEarn.lastWeekEarned`)}
                <CustomFastText style={styles.LastWeekEarnedValueText}>{lastWeekEarnedValue}</CustomFastText>
              </CustomFastText>
            </CustomView>
          }
          mainInfoComponent={
            <CustomView style={styles.RewardsProgressBlockContainer}>
                {
                  isMaxSlabReached
                    ? <CustomView style={styles.ProgressBlockMaxContainer}>
                        <CustomView style={styles.BgDashSoloContainer}>
                            <CustomDashed bgColor={colors.palette.greyD3D} width={Device.windowWidth - 96} />
                        </CustomView>
                        <CustomImage source = {images.image_connector} style={styles.ConnectorContainerSolo} />
                        <ProgressBlock variant={ProgressBlockColor.blue} reward={currentReward} />
                      </CustomView>
                    : <CustomView style={styles.ProgressBlockContainer}>
                        <CustomView style={styles.BgDashContainer}>
                          <CustomDashed bgColor={colors.palette.greyD3D} width={Device.windowWidth - 64} />
                        </CustomView>
                        <ProgressBlock variant={ProgressBlockColor.blue} reward={currentReward}/>
                        <CustomImage source = {images.image_connector} style={styles.ConnectorContainer} />
                        <ProgressBlock variant={ProgressBlockColor.red} reward={targetReward}/>
                      </CustomView>
                }
              <CustomView style={styles.BringMoreContainer}>
                <CustomFastText style={styles.BringMoreText}>{progressInfo}</CustomFastText>
              </CustomView>
            </CustomView>
          }
          customStyles={styles.RewardProgressCustomStyle}
        />
    </CustomView>
  )
})

enum ProgressBlockColor {
  blue = 'blue',
  red = 'red',
}

const ProgressBlock = (props:{
  variant: ProgressBlockColor
  reward: {
    rewardPercent: number|null,
    upperLimit: number|null,
    lowerLimit: number|null,
  }
}) => {
  const { reward, variant = ProgressBlockColor.blue } = props
  const { rewardPercent, upperLimit, lowerLimit } = reward || {}

  const userRange =
  (lowerLimit === upperLimit)
    ? `${lowerLimit}`
    : !upperLimit
        ? `${lowerLimit}+`
        : `${lowerLimit} - ${upperLimit}`
  const userRangeText = String(userRange) === "1" ? translate(`referAndEarn.activeUser`): translate(`referAndEarn.activeUsers`)
  const rewardPercentageText = rewardPercent
    ? `${rewardPercent}%`
    : ''

  // TODO: shorten this code
  const parentContainerStyle = {
    borderColor: variant === ProgressBlockColor.blue ? colors.palette.blue04 : colors.palette.redF27,
  }

  const childContainerStyle = {
    backgroundColor: variant === ProgressBlockColor.blue ? colors.palette.blueF4 : colors.palette.red4ED,
  }

  const activeUserValueTextStyle = {
    color: variant === ProgressBlockColor.blue ? colors.palette.blue04 : colors.palette.redF27,
  }
  const rewardValueTextStyle = {
    color: variant === ProgressBlockColor.blue ? colors.palette.blue04 : colors.palette.redF27,
  }

  const progressBlockInfoStyle = {
    color: variant === ProgressBlockColor.blue ? colors.palette.blue04 : colors.palette.redF27,
  }
  const iconColor = variant === ProgressBlockColor.blue ? colors.palette.blue04 : colors.palette.redF27
  const progressBlockInfo = variant === ProgressBlockColor.blue ? translate(`referAndEarn.youAreHere`) : translate(`referAndEarn.target`)
  return (
    <CustomView style={styles.BlockContainer}>
      <CustomView style={[styles.ProgressParentBlockContainer, parentContainerStyle]}>
        <CustomView style={[styles.ProgressChildBlockContainer, childContainerStyle]}>
        <CustomView style={styles.RowText}>
          <CustomFastText style={[styles.ActiveUserValueText, activeUserValueTextStyle]}>
            {userRange}
          </CustomFastText>
            <CustomFastText style={styles.ActiveUserText}>{userRangeText}</CustomFastText>
        </CustomView>
          <CustomView style={styles.RowText}>
            <CustomFastText style={[styles.RewardValueText, rewardValueTextStyle]}>
              {rewardPercentageText}
            </CustomFastText>
            <CustomFastText style={styles.RewardText}>{translate(`referAndEarn.reward`)}</CustomFastText>
          </CustomView>
        </CustomView>
      </CustomView>
      <Icon name={"loss"} size={10} style={styles.CaretDownIcon} color={iconColor} />
      <CustomFastText style={[styles.ProgressBlockInfo, progressBlockInfoStyle]}>{progressBlockInfo}</CustomFastText>
    </CustomView>
  )
}
