import React, { useState, useEffect } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { colors } from '@theme'

import Alert from '../../assets/alert.svg'

import { styles } from './power-ups-card.styles'
import { CustomImage } from '@components'
import { images } from '@utils'
import { useStores } from '@models'
import Timer from './timer'
import moment from 'moment'

export interface PowerUpsCardProps {
  data: any,
  activatePower: boolean
}

export const PowerUpsCard: React.FunctionComponent<PowerUpsCardProps> = observer((props) => {
  const { powerUpEligible, claimedForCurrentWeek, lastPowerUpEndTime } = props.data || {}

  const store = useStores()

  const { updatePowerUpModalState, powerUpClaimedCount: powerUpUsed, powerUpExpiry: expiry, powerUpClaimedCount } = store.MyRewardStore

  const handleActivatePowerUps = () => {
    updatePowerUpModalState(true)
  }

  return (
    <View style={styles.PowerUPSContainer}>
      <View style={styles.WeeklyBonusHeadingContainer}>
        <Text style={styles.PowerUPSText1}>POWER UPS</Text>
        <View style={styles.PowerUPSInfo}>
          <Text style={styles.PowerUPSText2}>Week : Mon - Sun</Text>
          <View style={styles.WeeklyBonusClaimedInfoOverlay} />
        </View>
      </View>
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
                  <View style={styles.PowerUpTextContainer}>
                    <View style={styles.SubContainer}>
                      <Text style={styles.PowerUPSTotalDetailText2}>{`${powerUpUsed || 0} / ${powerUpEligible || 0}`}</Text>
                    </View>
                    {
                      lastPowerUpEndTime || (moment(expiry) > moment())
                        ? <View style={[styles.SubContainer, styles.PowerUpTimer]}>
                          <CustomImage source={images['image_alarm_clock']} style={styles.AlarmClock}/>
                          <Timer time={expiry ? moment(expiry) : moment()} />
                        </View>
                        : null
                    }
                  </View>
                </View>
                <View style={styles.PowerUPSCardProgressContainer}>
                  {new Array(powerUpEligible).fill(1).map((progress, index) =>
                    <View key={`${progress}-${index}`}
                      style={[styles.PowerUPSProgressBar, index === 0 && styles.PowerUPSProgressLeftBorder, index === 4 && styles.PowerUPSProgressRightBorder, { backgroundColor: index < powerUpUsed ? colors.palette.blueFF : colors.palette.blueFF40 }]} />)}
                </View>
                <TouchableOpacity
                  style={styles.PowerUPSButton}
                  onPress={() => claimedForCurrentWeek || (moment(expiry) > moment()) ? null : handleActivatePowerUps()}
                  activeOpacity={claimedForCurrentWeek || (moment(expiry) > moment()) ? 1 : 0.4}
                >
                  <Text style={styles.PowerUPSButtonText}>
                    {moment(expiry) > moment() ? 'Powerup Activated' : 'Activate Power Ups'}
                  </Text>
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
})
