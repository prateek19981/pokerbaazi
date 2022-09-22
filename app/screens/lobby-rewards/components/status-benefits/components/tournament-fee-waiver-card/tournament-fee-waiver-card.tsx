import React from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/core'

import { CardView, CustomImage, CustomText, CustomTouchableOpacity } from '@components'
import { images } from '@utils'

import Alert from '../../assets/alert.svg'
import FiftyIcon from '../../assets/50PercentSticker.svg'
import TournamentLockIcon from '../../assets/tournament-fee-waiver-lock-icon.svg'

import { styles as weeklyStyles } from '../exclusive-weekly-bonus-card/exclusive-weekly-bonus-card.styles'
import { styles } from './tournament-fee-waiver-card.styles'

interface TournamentFeeWaiverCardProps {
  tournamentBenefitsEligibility: boolean,
  tournamentBenefits: [],
  tournamentFeesCashbackEarned: number
}

export const TournamentFeeWaiverCard: React.FunctionComponent<TournamentFeeWaiverCardProps> = (props) => {

  const navigation = useNavigation()
  const { tournamentBenefits, tournamentBenefitsEligibility, tournamentFeesCashbackEarned } = props

  return (
    <View style={styles.TournamentCardContainer}>
      <View style={styles.TournamentHeadingContainer}>
        <CustomText style={styles.TournamentFeeText1}>TOURNAMENT FEE WAVER</CustomText>
      </View>
      <CustomText style={styles.TournamentFeeStatusInfo}>Get 50% entry fee as commission balance.</CustomText>
      <CardView style={styles.TournamentFeeInfoContainer}>
        {
          tournamentBenefitsEligibility
            ? <View style={styles.TournamentFeeAlertTextContainer}>
              <View style={styles.TournamentFeeAlert}><Alert /></View>
              <View style={weeklyStyles.ClaimTopHeader}>
                <View style={weeklyStyles.ClaimBenefitsTopIconContainer}>
                  <CustomImage source={images['image_commission_balance_reward_icon']} style={weeklyStyles.ClaimBenefitsIcon}/>
                  <View style={weeklyStyles.WeeklyCommissionEarnedTextContainer}>
                    <CustomText style={weeklyStyles.WeeklyCommissionEarnedText}>
                      {tournamentFeesCashbackEarned || 0}
                    </CustomText>
                  </View>
                </View>
                <View style={weeklyStyles.WeeklyBonusAlertText}>
                  <CustomText style={styles.TournamentFeeAlertText1}>Total earning this month</CustomText>
                </View>
              </View>
            </View>
            : <View style={styles.TournamentFeeAlertTextContainer}>
              <View style={styles.TournamentFeeAlert}><Alert /></View>
              <View style={styles.TournamentFeeAlertText}>
                <CustomText style={styles.TournamentFeeAlertText2}>Upgrade </CustomText>
                <CustomText style={styles.TournamentFeeAlertText1}>to get benefit of </CustomText>
                <CustomText style={styles.TournamentFeeAlertText2}>Black & Platinum.</CustomText>
              </View>
            </View>
        }
        <View style={styles.TournamentFeeDetailsContainer}>
          <View style={styles.TournamentFeeHeading}>
            <FiftyIcon />
            <CustomText style={styles.TournamentFeeHeadingText1}>off </CustomText>
            <CustomText style={styles.TournamentFeeHeadingText2}>for Platinum and Black</CustomText>
          </View>
          <View style={styles.TournamentFeeDetails}>
            {
              tournamentBenefits && tournamentBenefits.length
                ? tournamentBenefits.map((item:any, index) =>
                  <CardView
                    style={styles.TournamentFeeDetail}
                    key={`tournament-fee-weaver-${index}`}
                  >
                    <CustomImage
                      source={
                        item.image2x
                          ? { uri: item.image2x }
                          : images['image_grinders_reward_icon']}
                      style={[
                        styles.TournamentFeeDetailIcon,
                        !tournamentBenefitsEligibility ? styles.TournamentFeeDetailOpacity : {}
                      ]}
                    />
                    {
                      !tournamentBenefitsEligibility
                        ? <View style={styles.TournamentFeeDetailLockIconContainer}>
                          <TournamentLockIcon width={31} height={41}/>
                        </View>
                        : null
                    }
                  </CardView>
                )
                : null
            }
          </View>
          <CustomTouchableOpacity
            onPress={() => navigation.navigate('HomeTourney')}
            style={styles.TournamentViewAllContainer}>
            <CustomText style={styles.TournamentViewAllText}>View All</CustomText>
          </CustomTouchableOpacity>
        </View>
        {
          !tournamentBenefitsEligibility
            ? <View style={styles.TournamentFeeOverlay} />
            : null
        }
      </CardView>
    </View>
  )
}
