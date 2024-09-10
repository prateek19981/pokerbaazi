import React from 'react'
import { observer } from 'mobx-react-lite'
import { CustomImage, CustomView, CustomFastText, Icon, DoubleDeckerCard, TooltipWithBottomsheet } from '@components'
import { translate } from '@translate'
import { colors } from '@theme'
import { Device, convertNumberToCommasKLC, images } from '@utils'
import { useStores } from '@models'
import { RAF_PLOTLINE_TEST_ID, PROGRESS_BLOCK_COLOR, WEEKLY_PROGRESS_MAIN_INFO_TYPE} from '@constants'
import { getImage } from '@assets'
import { CustomDashed } from '../custom-dashed'
import { styles } from './weekly-reward-slab.styles'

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
  const isCurrentOnly = Boolean(currentReward && !targetReward)
  const isTargetOnly = Boolean(!currentReward && targetReward)

  const lastWeekEarnedValue = (weeklyTotalEarnings && totalEarnings)
    ? `${translate('common.rupee')}${convertNumberToCommasKLC(weeklyTotalEarnings, true, true, true, false, true)} @${bonusPercent}%`
    : `${translate('common.rupee')}0`

  const progressInfo = translate(isCurrentOnly
    ? 'referAndEarn.bringMore&GetReward'
    : isTargetOnly
      ? 'referAndEarn.yourFriendsInactive'
      : 'referAndEarn.bringMore&Upgrade'
  )

  if (lifetimeEarningLimitReached)  {
    return (
      <CustomView style={styles.MaxLimitTextContainer}>
        <CustomFastText style= {styles.MaxLimitText}>{translate('referAndEarn.expiredBenefits')}{translate('common.rupee')}{convertNumberToCommasKLC(maxEarningLimit, true, true, true, false, true)}!</CustomFastText>
      </CustomView>
    )
  }

  if (!currentReward && !targetReward) {
    return null
  }

  return (
    <CustomView testID={RAF_PLOTLINE_TEST_ID.REWARD_SLAB_REFERRALS} style={styles.Container}>
      <CustomView style={styles.TitleContainer}>
        <CustomFastText style={styles.TitleSlabStyle}>{translate('referAndEarn.weeklyRewardSlabs')}</CustomFastText>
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
              {translate('referAndEarn.lastWeekEarned')}
              <CustomFastText style={styles.LastWeekEarnedValueText}>{lastWeekEarnedValue}</CustomFastText>
            </CustomFastText>
          </CustomView>
        }
        mainInfoComponent={
          <WeeklyProgressMainInfo
            currentReward={currentReward}
            targetReward={targetReward}
            progressInfoText={progressInfo}
            type={isCurrentOnly || isTargetOnly ? WEEKLY_PROGRESS_MAIN_INFO_TYPE.SINGLE : WEEKLY_PROGRESS_MAIN_INFO_TYPE.DOUBLE}
          />
        }
        customStyles={styles.RewardProgressCustomStyle}
      />
    </CustomView>
  )
})

const WeeklyProgressMainInfo: React.FC<WeeklyProgressMainInfoProps> = ({currentReward, targetReward, progressInfoText, type }) => {

  if (type === WEEKLY_PROGRESS_MAIN_INFO_TYPE.DOUBLE && currentReward && targetReward) {
    return (
      <CustomView style={styles.RewardsProgressBlockContainer}>
        <CustomView style={styles.ProgressBlockContainer}>
          <CustomView style={styles.BgDashContainer}>
            <CustomDashed bgColor={colors.palette.greyD3D} width={Device.windowWidth - 64} />
          </CustomView>
          <ProgressBlock variant={PROGRESS_BLOCK_COLOR.BLUE} reward={currentReward} />
          <CustomImage source={images.image_connector} style={styles.ConnectorContainer} />
          <ProgressBlock variant={PROGRESS_BLOCK_COLOR.RED} reward={targetReward} />
        </CustomView>
        <CustomView style={styles.BringMoreContainer}>
          <CustomFastText style={styles.BringMoreText}>{progressInfoText}</CustomFastText>
        </CustomView>
      </CustomView>
    )
  }

  const variant = targetReward ? PROGRESS_BLOCK_COLOR.RED : PROGRESS_BLOCK_COLOR.BLUE
  const reward = targetReward || currentReward
  return (
    <CustomView style={styles.RewardsProgressBlockContainer}>
      <CustomView style={styles.ProgressBlockMaxContainer}>
        <CustomView style={styles.BgDashSoloContainer}>
          <CustomDashed bgColor={colors.palette.greyD3D} width={Device.windowWidth - 96} />
        </CustomView>
        <CustomImage source={images.image_connector} style={styles.ConnectorContainerSolo} />
        {!!reward && <ProgressBlock variant={variant} reward={reward} />}
      </CustomView>
      <CustomView style={styles.BringMoreContainer}>
        <CustomFastText style={styles.BringMoreText}>{progressInfoText}</CustomFastText>
      </CustomView>
    </CustomView>
  )
}

const ProgressBlock: React.FC<ProgressBlockProps> = (props) => {
  const { reward, variant = PROGRESS_BLOCK_COLOR.BLUE } = props
  const { rewardPercent, upperLimit, lowerLimit } = reward || {}
  const isVariantBlue = variant === PROGRESS_BLOCK_COLOR.BLUE

  const userRange =
  (lowerLimit === upperLimit)
    ? `${lowerLimit}`
    : !upperLimit
      ? `${lowerLimit}+`
      : `${lowerLimit} - ${upperLimit}`
  const userRangeText = String(userRange) === '1' ? translate('referAndEarn.activeUser') : translate('referAndEarn.activeUsers')
  const rewardPercentageText = rewardPercent
    ? `${rewardPercent}%`
    : ''

  const variantConfig = {
    parentBlockContainerStyle: isVariantBlue ? styles.ProgressParentBlockContainerBlue : styles.ProgressParentBlockContainerRed,
    childBlockContainerStyle: isVariantBlue ? styles.ProgressChildBlockContainerBlue : styles.ProgressChildBlockContainerRed,
    activeUserValueText: isVariantBlue ? styles.ActiveUserValueTextBlue : styles.ActiveUserValueTextRed,
    rewardValueText: isVariantBlue ? styles.RewardValueTextBlue : styles.RewardValueTextRed,
    progressBlockInfoStyle: isVariantBlue ? styles.ProgressBlockInfoBlue : styles.ProgressBlockInfoRed,
    iconColor: isVariantBlue ? colors.palette.blue04 : colors.palette.redF27,
    progressBlockInfoText: isVariantBlue ? translate('referAndEarn.youAreHere') : translate('referAndEarn.target')
  }
  return (
    <CustomView style={styles.BlockContainer}>
      <CustomView style={variantConfig.parentBlockContainerStyle}>
        <CustomView style={variantConfig.childBlockContainerStyle}>
          <CustomView style={styles.RowText}>
            <CustomFastText style={variantConfig.activeUserValueText}>
              {userRange}
            </CustomFastText>
            <CustomFastText style={styles.ActiveUserText}>{userRangeText}</CustomFastText>
          </CustomView>
          <CustomView style={styles.RowText}>
            <CustomFastText style={variantConfig.rewardValueText}>
              {rewardPercentageText}
            </CustomFastText>
            <CustomFastText style={styles.RewardText}>{translate('referAndEarn.reward')}</CustomFastText>
          </CustomView>
        </CustomView>
      </CustomView>
      <Icon name={'loss'} size={10} style={styles.CaretDownIcon} color={variantConfig.iconColor} />
      <CustomFastText style={variantConfig.progressBlockInfoStyle}>{variantConfig.progressBlockInfoText}</CustomFastText>
    </CustomView>
  )
}

interface ProgressBlockProps {
  variant: PROGRESS_BLOCK_COLOR
  reward: Reward
}
interface WeeklyProgressMainInfoProps {
  currentReward: Reward | null
  targetReward: Reward | null
  progressInfoText: string
  type: WEEKLY_PROGRESS_MAIN_INFO_TYPE
}
type Reward = {
  rewardPercent: number|null
  upperLimit: number|null
  lowerLimit: number|null
}