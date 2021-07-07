import React from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { CardView, CustomImage } from '@components'

import Alert from '../../assets/alert.svg'
import FiftyIcon from '../../assets/50PercentSticker.svg'
import TournamentLockIcon from '../../assets/tournament-fee-waiver-lock-icon.svg'

import { styles } from './tournament-fee-waiver-card.styles'
import { images } from '@utils'

export const TournamentFeeWaiverCard: React.FunctionComponent = () => (
  <View style={styles.TournamentCardContainer}>
    <View style={styles.TournamentHeadingContainer}>
      <Text style={styles.TournamentFeeText1}>TOURNAMENT FEE WAVER</Text>
    </View>
    <Text style={styles.TournamentFeeStatusInfo}>Get 50% entry fee as commission balance.</Text>
    <CardView style={styles.TournamentFeeInfoContainer}>
      <View style={styles.TournamentFeeAlertTextContainer}>
        <View style={styles.TournamentFeeAlert}><Alert /></View>
        <View style={styles.TournamentFeeAlertText}>
          <Text style={styles.TournamentFeeAlertText2}>Upgrade </Text>
          <Text style={styles.TournamentFeeAlertText1}>to get benefit of </Text>
          <Text style={styles.TournamentFeeAlertText2}>Black & Platinum.</Text>
        </View>
      </View>
      <View style={styles.TournamentFeeDetailsContainer}>
        <View style={styles.TournamentFeeHeading}>
          <FiftyIcon />
          <Text style={styles.TournamentFeeHeadingText1}>off </Text>
          <Text style={styles.TournamentFeeHeadingText2}>for Platinum and Black</Text>
        </View>
        <View style={styles.TournamentFeeDetails}>
          <CardView style={styles.TournamentFeeDetail}>
            <CustomImage source={images['image_grinders_reward_icon']} style={styles.TournamentFeeDetailIcon}/>
            <View style={styles.TournamentFeeDetailLockIconContainer}>
              <TournamentLockIcon width={31} height={41}/>
            </View>
          </CardView>
          <CardView style={styles.TournamentFeeDetail}>
            <CustomImage source={images['image_bank_roll_reward_icon']} style={styles.TournamentFeeDetailIcon}/>
            <View style={styles.TournamentFeeDetailLockIconContainer}>
              <TournamentLockIcon width={31} height={41}/>
            </View>
          </CardView>
          <CardView style={styles.TournamentFeeDetail}>
            <CustomImage source={images['image_endboss_fee_reward_icon']} style={styles.TournamentFeeDetailIcon}/>
            <View style={styles.TournamentFeeDetailLockIconContainer}>
              <TournamentLockIcon width={31} height={41}/>
            </View>
          </CardView>
          <CardView style={styles.TournamentFeeDetail}>
            <CustomImage source={images['image_ppl_fee_reward_icon']} style={styles.TournamentFeeDetailIcon}/>
            <View style={styles.TournamentFeeDetailLockIconContainer}>
              <TournamentLockIcon width={31} height={41}/>
            </View>
          </CardView>
        </View>
        <TouchableOpacity activeOpacity={0.6} onPress={() => {}} style={styles.TournamentViewAllContainer}>
          <Text style={styles.TournamentViewAllText}>View All</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.TournamentFeeOverlay} />
    </CardView>
  </View>
)
