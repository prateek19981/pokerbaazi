import * as React from 'react'
import { ImageBackground, Text, View } from 'react-native'

import { CardView, ProgressBar } from '@components'
import { convertNumberToCommasKLC, DATE_FORMAT, Device, formatDate } from '@utils'
import { colors, Icon } from '@theme'

import { styles } from './level-upgrade-maintenance-card.styles'

import Alert from '../../assets/alert.svg'
import MonthlyCoins from '../../assets/monthlycoins.svg'
import Dollar from '../../assets/dollar.svg'
import { cardColorStyles } from '../../constants'

export interface LevelUpgradeDetailsContainerProps {
  nextLevelInfo: object,
  maintenanceInfo: object,
  membershipInfo: object
}

export const LevelUpgradeMaintenanceCard: React.FunctionComponent<LevelUpgradeDetailsContainerProps> = (props: any) => {
  const { nextLevelInfo, maintenanceInfo, membershipInfo } = props
  const { currentLevel } = membershipInfo
  const { requiredRake: maintenanceRequiredRake, maintenanceLevelName, levelTag3x: maintenanceBgImage } = maintenanceInfo
  const { requiredRake: nextLevelRequiredRake, nextLevelName, levelTag3x: nextLevelBgImage } = nextLevelInfo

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

  const trimBoldTags = (str) => {
    const initialText = str.split('<b>')
    const finalText = initialText[1].split('</b>')
    const finalStr = finalText[0].concat(' ')
    return finalStr
  }

  const getMessage = (msg) => {
    const msgArray = msg.split(' ')
    if (msgArray.length) {
      return msgArray.map((item, index) => {
        if (item.includes('<b')) {
          return (
            <Text style={styles.ExtraBenefitsText2} key={`msg-key-${item}-${index}`}>
              {trimBoldTags(item)}
            </Text>
          )
        }
        return (
          <Text style={styles.ExtraBenefitsText1} key={`msg-key-${item}-${index}`}>
            {`${item} `}
          </Text>
        )
      })
    }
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
            {membershipInfo && membershipInfo.achievementMessage ? getMessage(membershipInfo.achievementMessage) : null}
          </View>
        </View>
      </View>
      <View style={styles.LevelUpgradeDetailsContainer}>
        <View style={styles.LevelBoxContainer}>
          <CardView style={styles.LevelInitialBox}>
            <Text style={styles.LevelDate}>
              {maintenanceInfo && maintenanceInfo.date ? formatDate(maintenanceInfo.date, DATE_FORMAT.DD_MMM_YYYY) : formatDate(null, DATE_FORMAT.DD_MMM_YYYY)}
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
                    {maintenanceInfo && maintenanceInfo.date ? formatDate(maintenanceInfo.date, DATE_FORMAT.DD_MMM_YYYY) : formatDate(null, DATE_FORMAT.DD_MMM_YYYY)}
                  </Text>
                  <Text style={styles.LevelHeading2}>Maintain</Text>
                  <View style={styles.LevelGradientContainer}>
                    <ImageBackground
                      source={maintenanceBgImage ? { uri: maintenanceBgImage } : null}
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
                  {nextLevelInfo && nextLevelInfo.date ? formatDate(nextLevelInfo.date, DATE_FORMAT.DD_MMM_YYYY) : formatDate(null, DATE_FORMAT.DD_MMM_YYYY)}
                </Text>
                <Text style={styles.LevelHeading2}>Upgrade</Text>
                <View style={styles.LevelGradientContainer}>
                  <ImageBackground
                    source={nextLevelBgImage ? { uri: nextLevelBgImage } : null}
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
