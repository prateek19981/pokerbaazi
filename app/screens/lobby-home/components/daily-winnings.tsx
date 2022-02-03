import React from 'react'
import { View, Text, ImageBackground, Image, TouchableOpacity, Animated } from 'react-native'
import {  useTheme } from '@theme'
import { makeStyles } from '../lobby-home-new.styles'
import { useNavigation } from '@react-navigation/core'
import { useStores } from '@models'
import { convertNumberToCommasKLC } from '@utils'
import { winningStyle } from './leaderboard-widget.styles'


type Props = {
  rightFooterTitle: string
}

const DailyWinnings = (props: Props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const animatedButtonScale = new Animated.Value(1)
  const navigation = useNavigation()
  const store = useStores()

  const onPressIn = () => {
    Animated.timing(animatedButtonScale, {
      toValue: 0.95,
      useNativeDriver: true,
      duration: 150,
    }).start()
  }

  const onPressOut = () => {
    Animated.timing(animatedButtonScale, {
      toValue: 1,
      useNativeDriver: true,
      duration: 100,
    }).start()
  }
  const animatedScaleStyle = {
    transform: [{ scale: animatedButtonScale }]
  }

  const handleButtonClick = () => navigation.navigate('Leaderboards')

  const renderNoWinningView = () => (
    <TouchableOpacity
      onPress={handleButtonClick}
      onPressIn={onPressIn}
      onPressOut={onPressOut}
      activeOpacity={1}
    >
      <Animated.View style={animatedScaleStyle}>
        <ImageBackground
          source={ require('../assets/leaderboard-revamp/leaderboard-homepage-bg.png')}
          style={winningStyle.imageBgStyle}
          imageStyle={winningStyle.imageBgImageStyle}
        >
          <View style={winningStyle.imageBgContentContainer}>
            <Image source={require('../assets/leaderboard-revamp/no-winnings.png')} style={winningStyle.noWinningHeaderIcon} />
            <View style={winningStyle.noWinningTitleContainer}>
              <Text style={winningStyle.titleText}>
                No winnings yet!
              </Text>
              <Text style={winningStyle.noWinningSubTitleText}>
                Play and earn to check your daily winnings
              </Text>
            </View>
          </View>
        </ImageBackground>
        <View style={winningStyle.tileFooter}>
          <Text style={winningStyle.noWinningPlayEarnText}>
            Play and earn
          </Text>
        </View>
      </Animated.View>
    </TouchableOpacity>
  )

  const renderWinningView = () => (
      <View>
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
          <TouchableOpacity
            onPress={handleButtonClick}
            style={[winningStyle.winningFooterButtonContainer, {
              borderRightWidth: 1,
              borderColor: colors.palette.blue04,
            }]}>
            <Text style={winningStyle.noWinningPlayEarnText}>
              Withdraw now
            </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={handleButtonClick} style={winningStyle.winningFooterButtonContainer}>
            <Text style={winningStyle.noWinningPlayEarnText}>
              {props.rightFooterTitle}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
  )

  return(
    <View style={[winningStyle.container, styles.SectionBannerShadow]}>
      {
        store.UserStore.dailyLbWinnings ?
          renderWinningView()
          :
          renderNoWinningView()
      }
    </View>
  )
}

export default DailyWinnings
