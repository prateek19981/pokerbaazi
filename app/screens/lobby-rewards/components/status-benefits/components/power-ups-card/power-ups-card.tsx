import React from 'react'
import { Text, TouchableOpacity, View } from 'react-native'

import { colors } from '@theme'

import Alert from '../../assets/alert.svg'

import { styles } from './power-ups-card.styles'
import { CustomImage } from '@components'
import { images } from '@utils'

export interface PowerUpsCardProps {
  data: any
}

export const PowerUpsCard: React.FunctionComponent<PowerUpsCardProps> = (props) => {
  const { powerUpUsed, powerUpEligible, claimedForCurrentWeek } = props.data || {}

  return (
    <View style={styles.PowerUPSContainer}>
      <View style={styles.WeeklyBonusHeadingContainer}>
        <Text style={styles.PowerUPSText1}>POWER UPS</Text>
        <View style={styles.PowerUPSInfo}>
          <Text style={styles.PowerUPSText2}>Week : Mon - Sun</Text>
          <View style={styles.WeeklyBonusClaimedInfoOverlay} />
        </View>
      </View>
      <Text style={styles.PowerUPSPrize}>Earn 2x Diamonds for 24 hours on activating power ups.</Text>
      <View style={styles.PowerUPSDetailContainer}>
        <View style={styles.PowerUPSAlertTextContainer}>
          <View style={styles.PowerUPSAlert}><Alert /></View>
          {
            powerUpEligible
              ? <View style={styles.PowerUPSAlertText}>
                <Text style={styles.PowerUPSAlertText2}>Use this week Power Up to earn diamonds.</Text>
              </View>
              : <View style={styles.PowerUPSAlertText}>
                <Text style={styles.PowerUPSAlertText1}>Upgrade </Text>
                <Text style={styles.PowerUPSAlertText2}>to start getting Power Ups.</Text>
              </View>
          }
        </View>
        <View style={styles.PowerUPSCardContainer}>
          <View style={styles.PowerUpIconContainer}>
            <CustomImage source={images['image_powerups_reward_icon']} style={styles.PowerUpIcon}/>
            {
              !powerUpEligible
                ? <View style={styles.PowerUpLockIconContainer}>
                  <CustomImage source={images['image_powerups_lock_reward_icon']} style={styles.PowerUpIcon}/>
                </View>
                : null
            }
          </View>
          {
            powerUpEligible || powerUpUsed
              ? <View style={styles.PowerUPSCardProgressButtonContainer}>
                <View style={styles.PowerUPSCardHeadings}>
                  <Text style={styles.PowerUPSTotalDetailText1}>Total Powerups</Text>
                  <Text style={styles.PowerUPSTotalDetailText2}>{`${powerUpUsed || 0} / ${powerUpEligible && powerUpUsed ? powerUpEligible + powerUpUsed : 0}`}</Text>
                </View>
                <View style={styles.PowerUPSCardProgressContainer}>
                  {new Array(powerUpEligible + powerUpUsed).fill(1).map((progress, index) =>
                    <View key={`${progress}-${index}`}
                      style={[styles.PowerUPSProgressBar, index === 0 && styles.PowerUPSProgressLeftBorder, index === 4 && styles.PowerUPSProgressRightBorder, { backgroundColor: index < powerUpUsed ? colors.palette.blueFF : colors.palette.blueFF40 }]} />)}
                </View>
                <TouchableOpacity
                  style={styles.PowerUPSButton}
                  onPress={() => null}
                >
                  <Text style={styles.PowerUPSButtonText}>Activate Power Ups</Text>
                  {/* <PowerUpButton /> */}
                </TouchableOpacity>
                <Text style={styles.PowerUPSConditionsText}>* You can use only one powerup per week *</Text>
              </View>
              : null
          }
        </View>
        {
          !powerUpEligible
            ? <View style={styles.PowerUPSOverlay} />
            : null
        }
      </View>
    </View>
  )
}
