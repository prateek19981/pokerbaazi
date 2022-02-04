import React from 'react'
import { View, Text, ImageBackground, Image } from 'react-native'
import { useNavigation } from '@react-navigation/core'
import { observer } from 'mobx-react-lite'

import { CustomTouchableOpacity } from '@components'
import { convertNumberToCommasKLC, images } from '@utils'
import { useStores } from '@models'
import { colors, Icon } from '@theme'

import { styles } from './leaderboard-daily-winnings.styles'

type DailyWinningsProps = {
  leftActionTitle?: string
  leftActionNavigateTo?: string
  rightActionTitle?: string
  rightActionNavigateTo?: string
  containerNavigateTo?: string
}

export const LeaderboardDailyWinnings = observer((props: DailyWinningsProps) => {
  const navigation = useNavigation()
  const store = useStores()

  const { dailyLbWinnings } = store.UserStore

  const {
    rightActionTitle = 'Earn More',
    rightActionNavigateTo = 'Leaderboards',
    leftActionTitle = 'Withdraw now',
    leftActionNavigateTo = 'CashierWithdrawFunds',
    containerNavigateTo,
  } = props

  const onContainerPress = () => {
    if (containerNavigateTo) {
      navigation.navigate(containerNavigateTo)
    } else if (dailyLbWinnings) {
      navigation.navigate('LeaderboardUserStats')
    } else {
      navigation.navigate('Leaderboards')
    }
  }

  const onLeftActionPress = () => {
    navigation.navigate(leftActionNavigateTo)
  }

  const onRightActionPress = () => {
    navigation.navigate(rightActionNavigateTo)
  }

  const NoWinningView = () => (
    <CustomTouchableOpacity onPress={onContainerPress} activeOpacity={1}>
      <View>
        <ImageBackground
          source={ images.image_leaderboard_daily_winnings_background}
          style={styles.ImageBgStyle}
          imageStyle={styles.ImageBgImageStyle}
        >
          <View style={styles.ImageBgContentContainer}>
            <Image source={images.image_leaderboard_daily_winnings_no_winning} style={styles.NoWinningHeaderIcon} />
            <View style={styles.NoWinningTitleContainer}>
              <Text style={styles.TitleText}>No winnings yet!</Text>
              <Text style={styles.NoWinningSubTitleText}>Play and earn to check your daily winnings</Text>
            </View>
          </View>
        </ImageBackground>
        <View style={styles.TileFooter}>
          <Text style={styles.NoWinningPlayEarnText}>Play and earn</Text>
          <Icon name={'more-arrow'} size={10} color={colors.palette.blue67} />
        </View>
      </View>
    </CustomTouchableOpacity>
  )

  const WinningView = () => (
      <CustomTouchableOpacity onPress={onContainerPress}>
        <ImageBackground
          source={ images.image_leaderboard_daily_winnings_background}
          style={styles.ImageBgStyle}
          imageStyle={styles.ImageBgImageStyle}
        >
          <View style={styles.ImageBgContentContainer}>
            <Image resizeMode={'contain'} source={images.image_leaderboard_daily_winnings_banner} style={styles.WinningHeaderIcon} />
            <View style={styles.WinningTitleContainer}>
              <Text style={styles.TitleText}>
                Your Daily Winnings
              </Text>
              <Text style={styles.WinningSubTitleText}>
                Play more. Earn More.
              </Text>
            </View>
            <View style={styles.DailyEarningsContainer}>
              <Image source={images.image_money} style={styles.DailyEarningsIcon} />
              <Text style={styles.DailyEarningsText}>
                {`₹${convertNumberToCommasKLC(dailyLbWinnings)}`}
              </Text>
            </View>
          </View>
        </ImageBackground>
        <View style={styles.TileFooter}>
          <CustomTouchableOpacity onPress={onLeftActionPress} style={styles.WinningFooterButtonContainer}>
            <Text style={styles.NoWinningPlayEarnText}>
              {leftActionTitle}
            </Text>
            <Icon name={'more-arrow'} size={10} color={colors.palette.blue67} />
          </CustomTouchableOpacity>
          <View style={styles.Divider}/>
          <CustomTouchableOpacity onPress={onRightActionPress} style={styles.WinningFooterButtonContainer}>
            <Text style={styles.NoWinningPlayEarnText}>
              {rightActionTitle}
            </Text>
            <Icon name={'more-arrow'} size={10} color={colors.palette.blue67} />
          </CustomTouchableOpacity>
        </View>
      </CustomTouchableOpacity>
  )

  return (
    <View style={[styles.Container, styles.SectionBannerShadow]}>
      {dailyLbWinnings ? <WinningView /> : <NoWinningView />}
    </View>
  )
})
