import React, { useMemo } from 'react'
import { View } from 'react-native'

import { CustomImage, CustomImageBackground, CustomText, Icon, PersonalisedTargetsPrizeItem, PersonalisedTargetsProgressBar } from '@components'
import { addCommasToNumber, fixedToDecimal, getCountDownTime, images } from '@utils'
import { colors } from '@theme'
import { translate } from '@translate'

import { ActiveTargetDataType } from '../../model'

import { styles } from './personalised-target-summary-active-target-item.styles'
import { DOUBLE_PRIZE_TARGET_HOOD_HEIGHT, SINGLE_PRIZE_TARGET_HOOD_HEIGHT } from '@constants'
import { Device } from '@baazi-games/rn-utils-device'

type PersonalisedTargetSummaryActiveTargetProps = {
  targetData: ActiveTargetDataType
}

export const PersonalisedTargetSummaryActiveTargetItem = (props: PersonalisedTargetSummaryActiveTargetProps) => {
  const { targetData } = props
  const { totalCoinsConsumed, totalCoinsEarned, milestones, expireOn } = targetData

  const [milestoneProgress, nextMilestoneData, coinsLeftToEarn] = useMemo(() => {
    const eligibleCoins = totalCoinsEarned - totalCoinsConsumed
    let tempMilestoneProgress = 0
    let tempCoinsLeftToEarn = 0
    const nextMilestoneData = eligibleCoins
      ? milestones.find((item) => item.coins > eligibleCoins) || milestones[milestones.length - 1]
      : milestones?.[0] || null
    if (nextMilestoneData?.coins) {
      const { coins = 0 } = nextMilestoneData
      tempMilestoneProgress = coins ? (100 * eligibleCoins) / coins : 0
      tempCoinsLeftToEarn = coins - eligibleCoins
    }
    return [tempMilestoneProgress < 100 ? Math.min(tempMilestoneProgress, 99.99) : 100, nextMilestoneData, tempCoinsLeftToEarn]
  }, [targetData])

  const TargetPrizeList = () => (
    <>
      {nextMilestoneData?.prizes?.map((prize, index) => (
        <PersonalisedTargetsPrizeItem
          key={`prize-view-${prize}-${index}`}
          prize={prize}
          containerStyle={styles.TargetPrizeContainer}
          textStyle={styles.TargetPrizeText}
        />
      )) || <View />}
    </>
  )
  const calculateHoodHeight = () => {
    const filteredPrizes = nextMilestoneData.prizes.filter((item) => !!item.value)
    return filteredPrizes.reduce((accumulator, currentValue, index) => {
      if (currentValue.tournamentName && currentValue.tournamentName.length > 20) {
        return accumulator + index * 32 + Device.screenHeight * 0.02
      } else {
        return accumulator + index * 32
      }
    }, SINGLE_PRIZE_TARGET_HOOD_HEIGHT)
  }
  const getTargetHoodHeight: number = calculateHoodHeight()

  return (
    <View style={styles.Container}>
      <View style={styles.HeaderContainer}>
        <CustomImageBackground
          resizeMode={'stretch'}
          source={images.active_target_bg}
          style={[styles.BgIcon, { minHeight: getTargetHoodHeight }]}
        >
          <View style={styles.ActiveTargetTagContainer}>
            <CustomImage resizeMode={'contain'} source={images.active_target_tag} style={styles.ActiveTargetTag} />
          </View>
          <View style={styles.EarnWinContainer}>
            <CustomText style={styles.EarnWinText}>{translate('personalisedTarget.earnAndWin')}</CustomText>
            <Icon name={'more-arrow'} size={10} color={colors.palette.white} style={styles.ArrowIcon} />
          </View>
          <TargetPrizeList />
        </CustomImageBackground>
      </View>
      <View style={styles.FooterContainer}>
        <CustomImageBackground source={images.active_target_overlay} style={styles.ActiveTargetOverlay}>
          <View style={styles.CoinsEarnedContainer}>
            <CustomText style={styles.CoinsEarnedText}>
              {translate('personalisedTarget.coinsEarned')}{' '}
              <CustomText style={styles.TotalCoinsEarned}>{addCommasToNumber(fixedToDecimal(totalCoinsEarned, 2, true))}</CustomText>
            </CustomText>
            <CustomText style={styles.ExpiryText}>
              {translate('personalisedTarget.expiringIn')} <CustomText style={styles.ExpireOn}>{getCountDownTime(expireOn)}</CustomText>
            </CustomText>
          </View>
          <View style={styles.ProgressContainer}>
            <PersonalisedTargetsProgressBar progressPercentage={milestoneProgress} progressBackgroundColor={colors.palette.blue385} />
            <View style={styles.ProgressContentContainer}>
              <CustomText style={styles.EarnText}>{`${fixedToDecimal(milestoneProgress, 2, true)}% completed.`}</CustomText>
              {milestoneProgress < 100 ? (
                <View style={styles.MilestoneProgressContainer}>
                  <CustomText style={styles.EarnText}>Earn</CustomText>
                  <CustomImage resizeMode={'contain'} source={images.money_coin} style={styles.InProgressMoneyCoin} />
                  <CustomText style={styles.InProgressMoreCoinText}>
                    {`${addCommasToNumber(fixedToDecimal(coinsLeftToEarn, 2, true))} more coins to win prize.`}
                  </CustomText>
                </View>
              ) : null}
            </View>
          </View>
        </CustomImageBackground>
      </View>
    </View>
  )
}
