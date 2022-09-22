import React from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomText, CustomTouchableOpacity } from '@components'
import { colors } from '@theme'
import { getDateInUTC, images } from '@utils'
import { useStores } from '@models'

import Timer from './timer'
import Alert from '../../assets/alert.svg'

import { styles } from './power-ups-card.styles'

export interface PowerUpsCardProps {
  data: any,
  activatePower: boolean
}

export const PowerUpsCard: React.FunctionComponent<PowerUpsCardProps> = observer((props) => {
  const { powerUpEligible, claimedForCurrentWeek, lastPowerUpEndTime } = props.data || {}

  const store = useStores()

  const { updatePowerUpModalState, powerUpClaimedCount: powerUpUsed, powerUpExpiry: expiry } = store.MyRewardStore

  const handleActivatePowerUps = () => {
    updatePowerUpModalState(true)
  }

  return (
    <View style={styles.PowerUPSContainer}>
      <View style={styles.WeeklyBonusHeadingContainer}>
        <CustomText style={styles.PowerUPSText1}>POWER UPS</CustomText>
        <View style={styles.PowerUPSInfo}>
          <CustomText style={styles.PowerUPSText2}>Week : Mon - Sun</CustomText>
          <View style={styles.WeeklyBonusClaimedInfoOverlay} />
        </View>
      </View>
      <View style={styles.PowerUPSDetailContainer}>
        <View style={styles.PowerUPSAlertTextContainer}>
          <View style={styles.PowerUPSAlert}><Alert /></View>
          {
            powerUpEligible
              ? <View style={styles.PowerUPSAlertText}>
                <CustomText style={styles.PowerUPSAlertText2}>Use this week Power Up to earn diamonds.</CustomText>
              </View>
              : <View style={styles.PowerUPSAlertText}>
                <CustomText style={styles.PowerUPSAlertText1}>Upgrade </CustomText>
                <CustomText style={styles.PowerUPSAlertText2}>to start getting Power Ups.</CustomText>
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
                  <CustomText style={styles.PowerUPSTotalDetailText1}>Total Powerups</CustomText>
                  <View style={styles.PowerUpTextContainer}>
                    <View style={styles.SubContainer}>
                      <CustomText style={styles.PowerUPSTotalDetailText2}>{`${powerUpUsed || 0} / ${powerUpEligible || 0}`}</CustomText>
                    </View>
                    {
                      lastPowerUpEndTime || (getDateInUTC(expiry) > getDateInUTC())
                        ? <View style={[styles.SubContainer, styles.PowerUpTimer]}>
                          <CustomImage source={images['image_alarm_clock']} style={styles.AlarmClock}/>
                          <Timer time={expiry ? getDateInUTC(expiry) : getDateInUTC()} />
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
                <CustomTouchableOpacity
                  style={styles.PowerUPSButton}
                  disabled={claimedForCurrentWeek || (getDateInUTC(expiry) > getDateInUTC())}
                  onPress={handleActivatePowerUps}
                >
                  <CustomText style={styles.PowerUPSButtonText}>
                    {getDateInUTC(expiry) > getDateInUTC() ? 'Powerup Activated' : 'Activate Power Ups'}
                  </CustomText>
                  {/* <PowerUpButton /> */}
                </CustomTouchableOpacity>
                <CustomText style={styles.PowerUPSConditionsText}>* You can use only one powerup per week *</CustomText>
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
