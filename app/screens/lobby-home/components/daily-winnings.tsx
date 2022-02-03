import React, { useRef } from 'react'
import { View, Text, ImageBackground, Image } from 'react-native'
import { useNavigation } from '@react-navigation/core'

import { CustomTouchableOpacity } from '@components'
import { convertNumberToCommasKLC } from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'

import { winningStyle } from './leaderboard-widget.styles'
import { makeStyles } from '../lobby-home-new.styles'

type Props = {
  rightFooterTitle: string
}

const DailyWinnings = (props: Props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const navigation = useNavigation()
  const store = useStores()

  const onContainerPress = useRef(() => {
    if (store.UserStore.dailyLbWinnings) {
      navigation.navigate('LeaderboardUserStats')
    } else {
      navigation.navigate('Leaderboards')
    }
  }).current

  const onWithdrawNowPress = () => {
    navigation.navigate('CashierWithdrawFunds')
  }

  const NoWinningView = () => (
    <CustomTouchableOpacity onPress={onContainerPress} activeOpacity={1}>
      <View>
        <ImageBackground
          source={ require('../assets/leaderboard-revamp/leaderboard-homepage-bg.png')}
          style={winningStyle.imageBgStyle}
          imageStyle={winningStyle.imageBgImageStyle}
        >
          <View style={winningStyle.imageBgContentContainer}>
            <Image source={require('../assets/leaderboard-revamp/no-winnings.png')} style={winningStyle.noWinningHeaderIcon} />
            <View style={winningStyle.noWinningTitleContainer}>
              <Text style={winningStyle.titleText}>No winnings yet!</Text>
              <Text style={winningStyle.noWinningSubTitleText}>Play and earn to check your daily winnings</Text>
            </View>
          </View>
        </ImageBackground>
        <View style={winningStyle.tileFooter}>
          <Text style={winningStyle.noWinningPlayEarnText}>Play and earn</Text>
        </View>
      </View>
    </CustomTouchableOpacity>
  )

  const WinningView = () => (
      <CustomTouchableOpacity onPress={onContainerPress}>
        <ImageBackground
          source={ require('../assets/leaderboard-revamp/leaderboard-homepage-bg.png')}
          style={winningStyle.imageBgStyle}
          imageStyle={winningStyle.imageBgImageStyle}
        >
          <View style={winningStyle.imageBgContentContainer}>
            <Image resizeMode={'contain'} source={require('../assets/leaderboard-revamp/banner-icon.png')} style={winningStyle.winningHeaderIcon} />
            <View style={winningStyle.winningTitleContainer}>
              <Text style={winningStyle.titleText}>
                Your Daily Winnings
              </Text>
              <Text style={winningStyle.winningSubTitleText}>
                Play more. Earn More.
              </Text>
            </View>
            <View style={winningStyle.dailyEarningsContainer}>
              <Image source={require('../../home-tourney-details/assets/money.png')} style={winningStyle.dailyEarningsIcon} />
              <Text style={winningStyle.dailyEarningsText}>
                {`₹${convertNumberToCommasKLC(store.UserStore.dailyLbWinnings)}`}
              </Text>
            </View>
          </View>
        </ImageBackground>
        <View style={winningStyle.tileFooter}>
          <CustomTouchableOpacity
            onPress={onWithdrawNowPress}
            style={[winningStyle.winningFooterButtonContainer, {
              borderRightWidth: 1,
              borderColor: colors.palette.blue04,
            }]}>
            <Text style={winningStyle.noWinningPlayEarnText}>
              Withdraw now
            </Text>
          </CustomTouchableOpacity>
          <CustomTouchableOpacity onPress={onContainerPress} style={winningStyle.winningFooterButtonContainer}>
            <Text style={winningStyle.noWinningPlayEarnText}>
              {props.rightFooterTitle}
            </Text>
          </CustomTouchableOpacity>
        </View>
      </CustomTouchableOpacity>
  )

  return (
    <View style={[winningStyle.container, styles.SectionBannerShadow]}>
      {
        store.UserStore.dailyLbWinnings ? <WinningView /> : <NoWinningView />
      }
    </View>
  )
}

export default DailyWinnings
