import React, { useEffect, useState } from 'react'
import { View } from 'react-native'
import { Button } from 'react-native-elements'

import { CardView, CustomImage, CustomText, ProgressBar } from '@components'
import { convertNumberToCommasKLC, Device, images } from '@utils'

import TournamentLockIcon from '../../assets/tournament-fee-waiver-lock-icon.svg'
import Alert from '../../assets/alert.svg'
import { styles } from './exclusive-weekly-bonus-card.styles'
import { styles as LevelUpgradeStyle } from '../level-upgrade-maintenance-card/level-upgrade-maintenance-card.styles'
import { useNavigation } from '@react-navigation/core'
import MonthlyCoins from '../../assets/monthlycoins.svg'
import { colors, Icon } from '@theme'
import Dollar from '../../assets/dollar.svg'

interface WeeklyBonusProps {
  weeklyBonus: any
}

export const ExclusiveWeeklyBonusCard: React.FunctionComponent<WeeklyBonusProps> = (props) => {
  const { weeklyBonus } = props
  const navigation = useNavigation()

  const [progress, setProgress] = useState(0)

  const getProgress = () => {
    if (weeklyBonus) {
      const { weeklyTargetCoins, weeklyAccumulatedCoins } = weeklyBonus
      const tempProgress = 100 - ((100 * weeklyAccumulatedCoins) / weeklyTargetCoins)
      setProgress(tempProgress)
    }
  }

  useEffect(() => {
    if (weeklyBonus && Object.keys(weeklyBonus).length) {
      getProgress()
    }
  }, [weeklyBonus])

  const renderProgressView = () => {
    return (
      <View style={LevelUpgradeStyle.LevelUpgradeDetailsContainer}>
        <View style={LevelUpgradeStyle.LevelBoxContainer}>
          <CardView style={LevelUpgradeStyle.LevelInitialBox}>
            <CustomText style={LevelUpgradeStyle.LevelHeading1}>Monthly Coins</CustomText>
            <View style={LevelUpgradeStyle.RowCenter}><CustomText style={LevelUpgradeStyle.LevelCoinsValue1}>
              {`${weeklyBonus && weeklyBonus.weeklyAccumulatedCoins ? convertNumberToCommasKLC(weeklyBonus.weeklyAccumulatedCoins) : 0}`}
            </CustomText><MonthlyCoins />
            </View>
          </CardView>
          <View style={LevelUpgradeStyle.Dashed}>
            <CustomText ellipsizeMode='clip' numberOfLines={1} style={LevelUpgradeStyle.DashedText}>- - - - - - - - - - - - - - - - - - -
              - - - - - - - - -</CustomText>
          </View>
          <CardView style={LevelUpgradeStyle.LevelFinalBox}>
            <Icon name={'tick-icon'}
              size={16}
              color={colors.palette.grey3E3}
              style={LevelUpgradeStyle.TickIcon} />
            <CustomText style={LevelUpgradeStyle.LevelHeading2}>Target Coins</CustomText>
            <View style={styles.RowCenter}>
              <CustomText style={LevelUpgradeStyle.LevelCoinsValue2}>
                {`${weeklyBonus && weeklyBonus.weeklyTargetCoins ? convertNumberToCommasKLC(weeklyBonus.weeklyTargetCoins) : 0}`}
              </CustomText>
              <Dollar />
            </View>
          </CardView>
        </View>
        <View style={LevelUpgradeStyle.ProgressBarContainer}>
          <ProgressBar style={LevelUpgradeStyle.LevelProgress}
            width={Device.windowWidth * 0.85}
            progressStyle={{ backgroundColor: colors.palette.green4D }}
            progress={100 - progress}
          />
        </View>
        <View style={LevelUpgradeStyle.UnlockMilestoneContainer}>
          <CustomText style={LevelUpgradeStyle.UnlockMilestoneText1}>Milestone: </CustomText>
          <CustomText style={LevelUpgradeStyle.UnlockMilestoneText2}>
            {`${progress.toFixed(0)}% `}
          </CustomText>
          <CustomText style={LevelUpgradeStyle.UnlockMilestoneText3}>
            {
              weeklyBonus && weeklyBonus.weeklyTargetCoins
                ? `away from target`
                : null
            }
          </CustomText>
        </View>
      </View>
    )
  }

  const renderLockedComp = () => {
    return (
      <View style={styles.WeeklyBonusCardContainer}>
        <View style={styles.WeeklyBonusHeadingContainer}>
          <CustomText style={styles.WeeklyBonusText1}>EXCLUSIVE WEEKLY BONUS</CustomText>
          <View style={styles.WeeklyBonusClaimedInfo}>
            <CustomText style={styles.WeeklyBonusText2}>
              {`Claimed Benefit - ${weeklyBonus && weeklyBonus.timesCredited ? weeklyBonus.timesCredited : 0} times`}
            </CustomText>
            <View style={styles.WeeklyBonusClaimedInfoOverlay} />
          </View>
        </View>
        <CustomText style={styles.WeeklyBonusStatusInfo}>Earn weekly coins & win instant commission balance.</CustomText>
        <CardView style={styles.WeeklyBonusContainer}>
          <View style={styles.WeeklyBonusInfoContainer}>
            <View style={styles.WeeklyBonusAlertTextContainer}>
              <View style={styles.WeeklyBonusAlert}><Alert /></View>
              {
                weeklyBonus
                  ? <View style={styles.ClaimTopHeader}>
                    <View style={styles.ClaimBenefitsTopIconContainer}>
                      <CustomImage source={images['image_commission_balance_reward_icon']} style={styles.ClaimBenefitsIcon}/>
                      <View style={styles.WeeklyCommissionEarnedTextContainer}>
                        <CustomText style={styles.WeeklyCommissionEarnedText}>
                          {weeklyBonus.weeklyCommissionBalanceEarned ? convertNumberToCommasKLC(weeklyBonus.weeklyCommissionBalanceEarned) : 0}
                        </CustomText>
                      </View>
                    </View>
                    <View style={styles.WeeklyBonusAlertText}>
                      <CustomText style={styles.WeeklyBonusAlertText1}>Make coins to earn </CustomText>
                      <CustomText style={styles.WeeklyBonusAlertText2}>Commission Balance.</CustomText>
                    </View>
                  </View>
                  : <View style={styles.WeeklyBonusAlertText}>
                    <CustomText style={styles.WeeklyBonusAlertText1}>Make coins to earn </CustomText>
                    <CustomText style={styles.WeeklyBonusAlertText2}>Commission Balance.</CustomText>
                  </View>
              }
            </View>
            <View style={styles.WeeklyBonusWithdrawContainer}>
              <View style={styles.ExclusiveWeeklyBonusImageContainer}>
                <CustomImage source={images['image_exclusive_weekly_bonus_reward_icon']} style={styles.ExclusiveWeeklyBonusImage}/>
                {
                  !weeklyBonus || !weeklyBonus.weeklyCommissionBalanceEarned
                    ? <View style={styles.ExclusiveWeeklyBonusLockImageContainer}>
                      <TournamentLockIcon/>
                    </View>
                    : null
                }
              </View>
              <View style={styles.WeeklyBonusWithdrawClaimContainer}>
                <View style={styles.ClaimBenefitsIconContainer}>
                  <CustomImage source={images['image_commission_balance_reward_icon']} style={styles.ClaimBenefitsIcon}/>
                </View>
                <View style={styles.RowCenter}>
                  <CustomText style={styles.ClaimBenefitsText1}>Claim unlimited </CustomText>
                  <CustomText style={styles.ClaimBenefitsText2}>Benefits &</CustomText>
                </View>
                <View style={styles.RowCenter}>
                  <CustomText style={styles.WithDrawText1}>Withdraw instant </CustomText>
                  <CustomText style={styles.WithDrawText2}>Commission Balance</CustomText>
                </View>
                <Button
                  title={'Withdraw Now'}
                  titleStyle={styles.WithdrawButtonTitle}
                  buttonStyle={styles.WithdrawButton}
                  containerStyle={styles.WithdrawButtonContainer}
                  onPress={() => navigation.navigate('CashierCommission')}
                />
              </View>
            </View>
            {
              !weeklyBonus || !weeklyBonus.weeklyCommissionBalanceEarned
                ? <View style={styles.WeeklyBonusOverlay} />
                : null
            }
          </View>
          {
            !weeklyBonus || !weeklyBonus.weeklyCommissionBalanceEarned
              ? null
              : renderProgressView()
          }
        </CardView>
      </View>
    )
  }

  return (
    <>
      {
        renderLockedComp()
      }
    </>
  )
}
