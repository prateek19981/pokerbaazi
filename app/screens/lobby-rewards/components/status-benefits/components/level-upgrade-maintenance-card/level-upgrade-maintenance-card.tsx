import * as React from 'react'
import { Text, View } from 'react-native'

import { CardView, CustomGradient, ProgressBar } from '@components'
import { convertNumberToCommasKLC, Device } from '@utils'
import { colors, Icon } from '@theme'

import { styles } from './level-upgrade-maintenance-card.styles'

import Alert from '../../assets/alert.svg'
import MonthlyCoins from '../../assets/monthlycoins.svg'
import Dollar from '../../assets/dollar.svg'
import moment from 'moment'
import { cardColorStyles } from '../../constants'

export interface LevelUpgradeDetailsContainerProps {
  nextLevelInfo: object,
  maintenanceInfo: object,
  membershipInfo: object
}

export const LevelUpgradeMaintenanceCard: React.FunctionComponent<LevelUpgradeDetailsContainerProps> = (props: any) => {
  const { nextLevelInfo, maintenanceInfo, membershipInfo } = props
  const { currentLevel } = membershipInfo
  const { requiredRake: maintenanceRequiredRake, maintenanceLevelName } = maintenanceInfo
  const { requiredRake: nextLevelRequiredRake, nextLevelName } = nextLevelInfo

  const getProgress = () => {
    const progressType = maintenanceRequiredRake && maintenanceRequiredRake !== "0" ? 'maintenance' : 'normal'
    let progress = 0
    if (nextLevelRequiredRake && currentLevel && currentLevel.coins) {
      switch (progressType) {
        case 'maintenance': progress = (100 * (currentLevel.coins - 100000)) / (maintenanceRequiredRake + currentLevel.coins)
          break
        default : progress = (100 * currentLevel.coins) / nextLevelRequiredRake
          break
      }
    }
    return progress
  }

  return (
    <CardView style={styles.LeverUpgradeContainer}>
      <View style={styles.LevelUpgradeMaintainContainer}>
        <View style={styles.LevelUpgradeTextContainer}>
          <Text style={styles.LevelUpgradeHeading}>Level Upgrade & Maintenance</Text>
          <Text style={styles.MaintainPositionText}>Maintain the Position and Earn to Upgrade.</Text>
        </View>
        <View style={styles.ExtraBenefitsTextContainer}>
          <View style={styles.ExtraBenefitsAlert}><Alert /></View>
          <View style={styles.ExtraBenefitsAlertText}>
            <Text style={styles.ExtraBenefitsText1}>{membershipInfo && membershipInfo.achievementMessage ? membershipInfo.achievementMessage : ''}</Text>
            {/* <Text style={styles.ExtraBenefitsText2}>Platinum.</Text> */}
          </View>
        </View>
      </View>
      <View style={styles.LevelUpgradeDetailsContainer}>
        <View style={styles.LevelBoxContainer}>
          <CardView style={styles.LevelInitialBox}>
            <Text style={styles.LevelDate}>
              {maintenanceInfo && maintenanceInfo.date ? moment(maintenanceInfo.date).format('DD MMM, YYYY') : moment().format('DD MMM, YYYY')}
            </Text>
            <Text style={styles.LevelHeading1}>Monthly Coins</Text>
            <View style={styles.RowCenter}><Text style={styles.LevelCoinsValue1}>
              {`${currentLevel && currentLevel.coins ? convertNumberToCommasKLC(currentLevel.coins) : 0}`}
            </Text><MonthlyCoins />
            </View>
          </CardView>
          <View style={styles.Dashed}>
            <Text ellipsizeMode='clip' numberOfLines={1} style={styles.DashedText}>- - - - - - - - - - - - - - - - - - -
              - - - - - - - - -</Text>
          </View>
          {
            maintenanceInfo && maintenanceRequiredRake && maintenanceRequiredRake !== "0"
              ? <>
                <CardView style={nextLevelRequiredRake ? styles.LevelInitialBox : styles.LevelFinalBox}>
                  <Icon name={'tick-icon'}
                    size={16}
                    color={colors.palette.grey3E3}
                    style={styles.TickIcon} />
                  <Text style={styles.LevelDate}>
                    {maintenanceInfo && maintenanceInfo.date ? moment(maintenanceInfo.date).format('DD MMM, YYYY') : moment().format('DD MMM, YYYY')}
                  </Text>
                  <Text style={styles.LevelHeading2}>Maintain</Text>
                  <View style={styles.LevelGradientContainer}>
                    <CustomGradient
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      locations={[0, 0.3, 0.9]}
                      colors={[colors.palette.grayB9, colors.palette.grey3E3, colors.palette.grayB9]}
                      style={styles.LevelGradient}
                    />
                    <Text style={styles.LevelText}>{maintenanceLevelName || ''}</Text>
                  </View>
                  <View style={styles.RowCenter}>
                    <Text style={styles.LevelCoinsValue2}>
                      {`${maintenanceRequiredRake && currentLevel ? convertNumberToCommasKLC(maintenanceRequiredRake) : 0}`}
                    </Text>
                    <Dollar />
                  </View>
                </CardView>
                {
                  nextLevelRequiredRake
                    ? <View style={styles.Dashed}>
                      <Text ellipsizeMode='clip' numberOfLines={1} style={styles.DashedText}>- - - - - - - - - - - - - - - - - - -
                        - - - - - - - - -</Text>
                    </View>
                    : null
                }
              </>
              : null
          }
          {
            nextLevelRequiredRake
              ? <CardView style={styles.LevelFinalBox}>
                <Icon name={'tick-icon'}
                  size={16}
                  color={colors.palette.grey3E3}
                  style={styles.TickIcon} />
                <Text style={styles.LevelDate}>
                  {nextLevelInfo && nextLevelInfo.date ? moment(nextLevelInfo.date).format('DD MMM, YYYY') : moment().format('DD MMM, YYYY')}
                </Text>
                <Text style={styles.LevelHeading2}>Upgrade</Text>
                <View style={styles.LevelGradientContainer}>
                  <CustomGradient
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    locations={[0, 0.3, 0.9]}
                    colors={
                      [colors.palette.goldFF, colors.palette.white, colors.palette.goldFF]}
                    style={styles.LevelGradient}
                  />
                  <Text style={[
                    styles.LevelText,
                    nextLevelName && cardColorStyles[nextLevelName]
                      ? cardColorStyles[nextLevelName]
                      : {}
                  ]}>
                    {nextLevelName || ''}
                  </Text>
                </View>
                <View style={styles.RowCenter}>
                  <Text style={styles.LevelCoinsValue2}>
                    {`${nextLevelRequiredRake ? convertNumberToCommasKLC(nextLevelRequiredRake) : 0}`}
                  </Text>
                  <Dollar />
                </View>
              </CardView>
              : null
          }
        </View>
        <View style={styles.ProgressBarContainer}>
          <ProgressBar style={styles.LevelProgress}
            width={Device.windowWidth * 0.85}
            progressStyle={{ backgroundColor: colors.palette.green4D }}
            progress={getProgress()}
          />
        </View>
        <View style={styles.UnlockMilestoneContainer}>
          <Text style={styles.UnlockMilestoneText1}>Unlock Milestone: </Text>
          <Text style={styles.UnlockMilestoneText2}>
            {
              maintenanceRequiredRake
                ? `${(maintenanceRequiredRake && currentLevel ? 100 * ((currentLevel.coins + maintenanceRequiredRake) - currentLevel.coins) / maintenanceRequiredRake : 0).toFixed(0)}% `
                : `${(100 - (nextLevelRequiredRake && currentLevel ? (100 * currentLevel.coins) / nextLevelRequiredRake : 0)).toFixed(0)}% `
            }
          </Text>
          <Text style={styles.UnlockMilestoneText3}>
            {
              maintenanceRequiredRake
                ? `away from maintaining to ${currentLevel?.levelName}.`
                : `away from upgrading to ${nextLevelInfo?.nextLevelName}.`
            }
          </Text>
        </View>
      </View>
    </CardView>
  )
}
