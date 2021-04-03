import * as React from "react"
import { View, Text, ScrollView, Image, TouchableOpacity, Dimensions, ImageBackground, StatusBar } from 'react-native'
import { observer } from "mobx-react-lite"
import { Button } from 'react-native-elements'

import { tinyCarousel, styles, mainCarousel } from './status-benefits.styles'
import { CardView, Carousel, CustomImage, Pagination } from '@components'
import { colors, fonts, Icon } from '@theme'
import { HorizontalProgress } from './components/progress/progress'
import { useCallback } from 'react'
import { deeplinkNavigate } from '@utils'
import LinearGradient from 'react-native-linear-gradient'

import RewardsStar from './assets/rewards-star.svg'
import PowerButton from './assets/actiavte-button.svg'
import { RewardsCarousel } from './components/rewards-carousel/rewards-carousel'
import { useIsFocused } from '@react-navigation/native'
import FocusAwareStatusBar from "../focus-aware-status-bar/focus-aware-status.bar"

export interface StatusBenefitsProps {
}

/**
 * Describe your component here
 */
export const StatusBenefits: React.FunctionComponent<StatusBenefitsProps> = (props) => {

  const isFocused = useIsFocused()

  const rewardsStore = [
    {
      imgSrc: require('./assets/baazi-rewards-banner-1.png')
    },
    {
      imgSrc: require('./assets/baazi-rewards-banner-2.png')
    },
    {
      imgSrc: require('./assets/baazi-rewards-banner-1.png')
    }
  ]

  const blackStatusBenefits = [
    {
      imgSrc: require('./assets/banner-1-benefits.png')
    },
    {
      imgSrc: require('./assets/banner-1-benefits.png')
    },
    {
      imgSrc: require('./assets/banner-1-benefits.png')
    }
  ]

  const gameStats = [
    {
      imgSrc: require('./assets/game-stats-group-1.png')
    },
    {
      imgSrc: require('./assets/game-stats-group-1.png')
    },
    {
      imgSrc: require('./assets/game-stats-group-1.png')
    }
  ]

  const progressPointerPosition = (38000 / 50000) * 100 - 3.5

  return (
    <ScrollView style={styles.TopContainer}>
      <FocusAwareStatusBar barStyle="dark-content" />
      <View style={styles.Container}>
        <Text style={styles.MemberShipStatus}>MEMBERSHIP STATUS</Text>
        <View style={styles.StarBalanceContainer}>
          <Text style={styles.StarBalanceLabel}>Star Balance</Text>
          <View style={styles.StarBalanceValueContainer}>
            <RewardsStar width={12} height={12}/>
            <Text style={styles.StarBalanceValue}>5,250</Text>
          </View>
        </View>
        <CardView style={styles.MemberShipStatusCardContainer}>
          <View style={styles.MemberShipStatusCard}>
            <View style={styles.MemberShipStatusCardText}>
              <Text style={styles.UserName}>Avneet Rana</Text>
              <View style={styles.UserNameContainer}>
                <Text style={styles.UserMemberShipStatusText}>Black Status</Text>
              </View>
              <Text style={styles.BaaziRewardsText}>Baazi Rewards</Text>
            </View>
          </View>
        </CardView>
        <Text style={styles.MemberShipStatusExpiry}>Black status till 31st October, 2020</Text>
        <Text style={styles.MemberShipStatusMaintainText}>Earn <Text style={styles.MemberShipStatusMaintainTextValue}>2,500 stars</Text> by 31/10/20 for another month of Black</Text>
        <View style={styles.EarnStatusContainer}>
          <Image source={require('./assets/earn-timer.png')}/>
          <Text style={styles.EarnStatusText}>Earn 50,000 stars by 31/10/20 to unlock Platinum</Text>
        </View>
        <Button
          title={'View all tiers and benefits'}
          titleStyle={styles.BenefitsButtonTitle}
          buttonStyle={styles.BenefitsButton}
          containerStyle={[styles.BenefitsButtonContainer, { marginLeft: 0 }]}
        />
      </View>
      <View style={styles.Separator}/>
      <View style={styles.MemberShipBenefitsContainer}>
        <Text style={styles.MemberShipBenefits}>MY MEMBERSHIP BENEFITS</Text>
        <TouchableOpacity style={styles.MemberShipBenefitsWeeklyTargetContainer}>
          <Text style={styles.MemberShipBenefitsWeeklyTargetText}>EXCLUSIVE WEEKLY TARGETS FOR BLACK LEVEL</Text>
          <Icon name={'tool-tip-dark-icon'} size={16} />
        </TouchableOpacity>
        <Text style={styles.MemberShipBenefitsEarnEveryRake}>Earn ₹10,000 on every ₹50,000 of rake</Text>
        <View style={styles.MemberShipBenefitsProgressContainer}>
          <View style={ styles.MemberShipBenefitsProgressPointerTextContainer }>
            <View style={{ ...styles.ProgressPointerPosition, ...{ left: `${progressPointerPosition}%` } }}>
              <Text style={styles.MemberShipBenefitsProgressText}>38,000</Text>
              <View style={styles.ProgressBarArrow}/>
            </View>
          </View>
          <HorizontalProgress
            inactiveProgressColor={colors.palette.white}
            progressColor={colors.palette.black00}
            progress={'38000'}
            style={styles.MemberShipBenefitsProgress}
          />
          <View style={[styles.MemberShipBenefitsProgressTextContainer, { marginTop: 11, flexDirection: 'row' }]}>
            <Text style={styles.MemberShipBenefitsProgressText}>0</Text>
            <Text style={styles.MemberShipBenefitsProgressText}>₹50,000</Text>
          </View>
        </View>
      </View>
      <View style={styles.BaaziRewardStoreContainer}>
        <Text style={styles.BaaziRewardsStore}>BAAZI REWARDS STORE</Text>
        <Text style={styles.BaaziRewardsStorePrize}>Earn 15 stars on every ₹100 of rake and claim exclusive prizes</Text>
        <RewardsCarousel
          caruselData={rewardsStore}
        />
        <Button
          title={'Visit Baazi Rewards Store'}
          titleStyle={styles.BenefitsButtonTitle}
          buttonStyle={styles.BenefitsButton}
          containerStyle={styles.BenefitsButtonContainer}
        />
      </View>
      <View style={styles.PowerUPSContainer}>
        <Text style={styles.PowerUPSContent}>POWER UPS</Text>
        <Text style={styles.PowerUPSPrize}>Earn 2x stars on activating power ups</Text>
        <View style={styles.PowerUPSBGImageContainer}>
          <ImageBackground source={require('./assets/power-up-bg.png')} style={styles.PowerUPSBGImage}>
            <View style={{ flex: 1 }}>
              <LinearGradient locations={[0.10, 0.50, 1]} start={{ x: 0, y: 0 }} end={{ x: 0.8, y: 0 }} colors={[colors.palette.greyF2, colors.palette.white, colors.palette.greyF2]}
                style={styles.CardViewGradient}
              />
            </View>
            <View style={styles.PowerUPSCardContainer}>
              <Image source={require('./assets/power-up-icon.png')}/>
              <View style={styles.PowerUPSCardProgressButtonContainer}>
                <View style={styles.PowerUPSCardProgressContainer}>{[1, 2, 3, 4, 5].map((progress, index) =>
                  <View key={progress} style={[styles.PowerUPSProgressBar, index === 0 && styles.PowerUPSProgressLeftBorder, index === 4 && styles.PowerUPSProgressRightBorder, { backgroundColor: index < 2 ? colors.palette.blueFF : colors.palette.blueFF40 }]}/>)}
                </View>
                <View>
                  <TouchableOpacity activeOpacity={0.6} style={styles.PowerUPSButton}>
                    <PowerButton/>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </ImageBackground>
        </View>
      </View>
      <View style={styles.BaaziRewardStoreContainer}>
        <Text style={styles.BaaziRewardsStore}>EXCLUSIVE BLACK STATUS BENEFITS</Text>
        <Text style={styles.BaaziRewardsStorePrize}>The best in class benefits</Text>
        <RewardsCarousel
          caruselData={blackStatusBenefits}
        />
        <Button
          title={'View All Benefits'}
          titleStyle={styles.BenefitsButtonTitle}
          buttonStyle={styles.BenefitsButton}
          containerStyle={styles.BenefitsButtonContainer}
        />
      </View>
      <View style={styles.BaaziRewardStoreContainer}>
        <Text style={styles.BaaziRewardsStore}>EXCLUSIVE BLACK STATUS PRODUCTS FEATURES</Text>
        <RewardsCarousel
          caruselData={gameStats}
        />
      </View>
    </ScrollView>
  )
}
