import React from 'react'
import { Image, ImageBackground, Text, View } from 'react-native'
import { useNavigation } from '@react-navigation/core'
import { observer } from 'mobx-react-lite'

import { convertNumberToCommasKLC, images } from '@utils'
import { useStores } from '@models'
import { colors } from '@theme'
import { config } from '@config'

import { CardView } from '../card-view'

import { styles } from './leaderboard-daily-winnings-cash-list.styles'
import SectionRedirection from '../common-assets/section-redirection.svg'

type DailyWinningsProps = {
  leaderboardType: 'LEADERBOARD_WINNINGS' | 'LEADERBOARD_VIEW_ALL' | 'LEADERBOARD_WHAT'
}

const leaderboardText = {
  LEADERBOARD_WINNINGS: 'LEADERBOARD_WINNINGS',
  LEADERBOARD_VIEW_ALL: 'LEADERBOARD_VIEW_ALL',
  LEADERBOARD_WHAT: 'LEADERBOARD_WHAT'
}

export const LeaderboardDailyWinningsCashList = observer((props: DailyWinningsProps) => {
  const navigation = useNavigation()
  const store = useStores()

  const { leaderboardType } = props

  const { dailyLbWinnings, lifetimeLbWinnings } = store.UserStore

  const getSubText = () => {
    let text = 'Click here and view all winnings'
    if (leaderboardType === leaderboardText.LEADERBOARD_VIEW_ALL) {
      text = 'View all Leaderboards'
    } else if (leaderboardType === leaderboardText.LEADERBOARD_WHAT) {
      text = 'What are Leaderboards ?'
    }
    return text
  }

  const onContainerPress = () => {
    if (leaderboardType === 'LEADERBOARD_VIEW_ALL') {
      navigation.navigate('Leaderboards')
    } else if (leaderboardType === 'LEADERBOARD_WHAT') {
      navigation.navigate('BrowserView', {
        uri: config.LEADERBOARD_DETAILS,
        title: 'What are LBs?',
        showHeader: true
      })
    } else {
      navigation.navigate('LeaderboardUserStats')
    }
  }

  const WinningView = () => (
    <View style={styles.ImageBgContentContainer}>
      <Image resizeMode={'contain'} source={images.image_leaderboard_daily_winnings_banner} style={styles.WinningHeaderIcon} />
      <View style={styles.WinningTitleContainer}>
        <Text style={styles.TitleText}>{dailyLbWinnings ? `Today's Leaderboard Winnings` : `Lifetime Leaderboard Winnings`}</Text>
        <View style={{ flexDirection: 'row' }}>
          <Text style={styles.WinningSubTitleText}>{getSubText()}</Text>
          <SectionRedirection fill={colors.palette.white} width={20}/>
        </View>
      </View>
      <View style={styles.DailyEarningsContainer}>
        <Image source={images.image_money} style={styles.DailyEarningsIcon} />
        <Text style={styles.DailyEarningsText}>{`₹${convertNumberToCommasKLC(dailyLbWinnings || lifetimeLbWinnings)}`}</Text>
      </View>
    </View>
  )

  return (
    <CardView style={styles.Container} onPress={onContainerPress} isTouchable={true}>
        <ImageBackground
          source={ images.image_leaderboard_daily_winnings_background}
          style={styles.ImageBgStyle}
          imageStyle={styles.ImageBgImageStyleCash}
        >
          <WinningView />
        </ImageBackground>
    </CardView>
  )
})
