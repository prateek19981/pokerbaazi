import * as React from 'react'
import { Text, View } from 'react-native'

import { CardView, CustomGradient, ProgressBar } from '@components'
import { Device } from '@utils'
import { colors, Icon } from '@theme'

import { styles } from './level-upgrade-maintenance-card.styles'

import Alert from '../../assets/alert.svg'
import MonthlyCoins from '../../assets/monthlycoins.svg'
import Dollar from '../../assets/dollar.svg'
import moment from 'moment'

export interface LevelUpgradeDetailsContainerProps {
  nextLevelInfo: object,
  maintainanceInfo: object,
  membershipInfo: object
}

export const LevelUpgradeMaintainanceCard: React.FunctionComponent<LevelUpgradeDetailsContainerProps> = (props: any) => {
  const { nextLevelInfo, maintainanceInfo, membershipInfo } = props
  const { currentLevel } = membershipInfo
  const { requiredRake: maintainanceRequiredRake, maintenanceLevelName } = maintainanceInfo
  const { requiredRake: nextLevelRequiredRake, nextLevelName } = nextLevelInfo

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
            <Text style={styles.ExtraBenefitsText1}>Earn extra benefits by maintaining to </Text>
            <Text style={styles.ExtraBenefitsText2}>Platinum.</Text>
          </View>
        </View>
      </View>
      <View style={styles.LevelUpgradeDetailsContainer}>
        <View style={styles.LevelBoxContainer}>
          <CardView style={styles.LevelInitialBox}>
            <Text style={styles.LevelDate}>
              {maintainanceInfo && maintainanceInfo.date ? moment(maintainanceInfo.date).format('DD MMM, YYYY') : moment().format('DD MMM, YYYY')}
            </Text>
            <Text style={styles.LevelHeading1}>Monthly Coins</Text>
            <View style={styles.RowCenter}><Text style={styles.LevelCoinsValue1}>
              {`${currentLevel && currentLevel.coins ? (currentLevel.coins / 1000) : 0}K`}
            </Text><MonthlyCoins />
            </View>
          </CardView>
          <View style={styles.Dashed}>
            <Text ellipsizeMode='clip' numberOfLines={1} style={styles.DashedText}>- - - - - - - - - - - - - - - - - - -
              - - - - - - - - -</Text>
          </View>
          {
            maintainanceInfo
              ? <>
                <CardView style={styles.LevelInitialBox}>
                  <Icon name={'tick-icon'}
                    size={16}
                    color={colors.palette.grey3E3}
                    style={styles.TickIcon} />
                  <Text style={styles.LevelDate}>
                    {maintainanceInfo && maintainanceInfo.date ? moment(maintainanceInfo.date).format('DD MMM, YYYY') : moment().format('DD MMM, YYYY')}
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
                      {`${maintainanceRequiredRake && currentLevel ? (maintainanceRequiredRake) / 1000 : 0}k`}
                    </Text>
                    <Dollar />
                  </View>
                </CardView>
                <View style={styles.Dashed}>
                  <Text ellipsizeMode='clip' numberOfLines={1} style={styles.DashedText}>- - - - - - - - - - - - - - - - - - -
                  - - - - - - - - -</Text>
                </View>
              </>
              : null
          }
          <CardView style={styles.LevelFinallBox}>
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
                colors={[colors.palette.black00, colors.palette.black0E, colors.palette.black03]}
                style={styles.LevelGradient}
              />
              <Text style={styles.LevelText}>{nextLevelName || ''}</Text>
            </View>
            <View style={styles.RowCenter}>
              <Text style={styles.LevelCoinsValue2}>
                {`${nextLevelRequiredRake ? (nextLevelRequiredRake / 1000) : 0}k`}
              </Text>
              <Dollar />
            </View>
          </CardView>
        </View>
        <View style={styles.ProgressBarContainer}>
          <ProgressBar style={styles.LevelProgress}
            width={Device.windowWidth * 0.85}
            progressStyle={{ backgroundColor: colors.palette.green4D }}
            progress={
              nextLevelRequiredRake && currentLevel
                ? maintainanceRequiredRake
                  ? (100 * (currentLevel.coins - 100000)) / (maintainanceRequiredRake + currentLevel.coins)
                  : 0
                : currentLevel && currentLevel.coins
                  ? (100 * currentLevel.coins) / nextLevelRequiredRake
                  : 0
            }
          />
        </View>
        <View style={styles.UnlockMilestoneContainer}>
          <Text style={styles.UnlockMilestoneText1}>Unlock Milestone: </Text>
          <Text style={styles.UnlockMilestoneText2}>
            {
              maintainanceRequiredRake
                ? `${(maintainanceRequiredRake && currentLevel ? 100 * ((currentLevel.coins + maintainanceRequiredRake) - currentLevel.coins) / maintainanceRequiredRake : 0).toFixed(0)}% `
                : `${(100 - (nextLevelRequiredRake && currentLevel ? (100 * currentLevel.coins) / nextLevelRequiredRake : 0)).toFixed(0)}% `
            }
          </Text>
          <Text style={styles.UnlockMilestoneText3}>
            {
              maintainanceRequiredRake
                ? `away from maintaining to ${currentLevel?.levelName}.`
                : `away from upgrading to ${nextLevelInfo?.nextLevelName}.`
            }
          </Text>
        </View>
      </View>
    </CardView>
  )
}
