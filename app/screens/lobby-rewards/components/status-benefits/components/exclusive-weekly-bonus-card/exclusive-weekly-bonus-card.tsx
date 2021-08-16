import React from 'react'
import { Text, View } from 'react-native'
import { Button } from 'react-native-elements'

import { CustomImage } from '@components'
import { convertNumberToCommasKLC, images } from '@utils'

import TournamentLockIcon from '../../assets/tournament-fee-waiver-lock-icon.svg'
import Alert from '../../assets/alert.svg'

import { styles } from './exclusive-weekly-bonus-card.styles'
import { useNavigation } from '@react-navigation/core'

interface WeeklyBonusProps {
  weeklyBonus: object
}

export const ExclusiveWeeklyBonusCard: React.FunctionComponent<WeeklyBonusProps> = (props) => {
  const { weeklyBonus } = props
  const navigation = useNavigation()

  const renderLockedComp = () => {
    return (
      <View style={styles.WeeklyBonusCardContainer}>
        <View style={styles.WeeklyBonusHeadingContainer}>
          <Text style={styles.WeeklyBonusText1}>EXCLUSIVE WEEKLY BONUS</Text>
          <View style={styles.WeeklyBonusClaimedInfo}>
            <Text style={styles.WeeklyBonusText2}>
              {`Claimed Benefit - ${weeklyBonus && weeklyBonus.timesCredited ? weeklyBonus.timesCredited : 0} times`}
            </Text>
            <View style={styles.WeeklyBonusClaimedInfoOverlay} />
          </View>
        </View>
        <Text style={styles.WeeklyBonusStatusInfo}>Earn weekly coins & win instant commission balance.</Text>
        <View style={styles.WeeklyBonusInfoContainer}>
          <View style={styles.WeeklyBonusAlertTextContainer}>
            <View style={styles.WeeklyBonusAlert}><Alert /></View>
            {
              weeklyBonus
                ? <View style={styles.ClaimTopHeader}>
                  <View style={styles.ClaimBenefitsTopIconContainer}>
                    <CustomImage source={images['image_commission_balance_reward_icon']} style={styles.ClaimBenefitsIcon}/>
                    <View style={styles.WeeklyCommissionEarnedTextContainer}>
                      <Text style={styles.WeeklyCommissionEarnedText}>
                        {weeklyBonus.weeklyCommissionBalanceEarned ? convertNumberToCommasKLC(weeklyBonus.weeklyCommissionBalanceEarned) : 0}
                      </Text>
                    </View>
                  </View>
                  <View style={styles.WeeklyBonusAlertText}>
                    <Text style={styles.WeeklyBonusAlertText1}>Make coins to earn </Text>
                    <Text style={styles.WeeklyBonusAlertText2}>Commission Balance.</Text>
                  </View>
                </View>
                : <View style={styles.WeeklyBonusAlertText}>
                  <Text style={styles.WeeklyBonusAlertText1}>Make coins to earn </Text>
                  <Text style={styles.WeeklyBonusAlertText2}>Commission Balance.</Text>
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
                <Text style={styles.ClaimBenefitsText1}>Claim unlimited </Text>
                <Text style={styles.ClaimBenefitsText2}>Benefits &</Text>
              </View>
              <View style={styles.RowCenter}>
                <Text style={styles.WithDrawText1}>Withdraw instant </Text>
                <Text style={styles.WithDrawText2}>Commission Balance</Text>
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
