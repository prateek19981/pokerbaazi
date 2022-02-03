import React from 'react'
import { View, Text, ImageBackground, Image } from 'react-native'
import { useNavigation } from '@react-navigation/core'
import { observer } from 'mobx-react-lite'

import { CustomTouchableOpacity } from '@components'
import { addCommasToNumber, formatDateRange, images } from '@utils'
import { useStores } from '@models'
import { colors, Icon } from '@theme'

import { styles } from './recents-winnings.styles'

export const RecentWinnings = observer(() => {
  const navigation = useNavigation()
  const store = useStores()
  const { recentWinnings } = store.LeaderboardStore.selectedCashPromotion || {}

  const handleButtonClick = () => navigation.navigate('CompleteLeaderboardListing')

  const NoWinningView = () => (
    <ImageBackground source={images.image_recent_winning_bg} style={styles.ImageBgStyle}>
      <View style={styles.ImageBgContentContainer}>
        <Image source={images.image_no_winning} style={styles.NoWinningHeaderIcon} />
        <View style={styles.NoWinningTitleContainer}>
          <Text style={styles.NoWinningSubTitleText}>No winnings yet,</Text>
          <Text style={styles.NoWinningSubTitleText}>Keep playing, keep winning!</Text>
        </View>
      </View>
    </ImageBackground>
  )

  const WinningView = () => (
    <>
      <ImageBackground source={images.image_recent_winning_bg} style={styles.ImageBigBgStyle}>
        <View style={styles.ImageBgContentContainer}>
          <Image resizeMode={'contain'} source={images.image_winnings} style={styles.WinningHeaderIcon} />
          <View style={styles.WinningTitleContainer}>
            <View style={styles.WinningDateContainer}>
              <Text style={styles.WinningHeaderText}>
                Winnings for <Text style={styles.WinningHeaderDate}>{formatDateRange(recentWinnings.start_date, recentWinnings.end_date)}</Text>
              </Text>
            </View>
            <View style={styles.MyWinningContainer}>
              <View style={styles.WinningItemContainer}>
                <Text style={styles.MyWinningsText}>My winnings</Text>
                <View style={styles.MyWinningDetailContainer}>
                  <Image source={images.image_leaderboard_money} style={styles.MoneyImage} />
                  <Text style={styles.MyWinnings}>{addCommasToNumber(recentWinnings.prize)}</Text>
                </View>
              </View>
              <View style={styles.WinningItemContainer}>
                <Text style={styles.MyWinningsText}>My Rank</Text>
                <View style={styles.MyWinningDetailContainer}>
                  <Image source={images.image_leaderboard_rank} style={styles.MoneyImage} />
                  <Text style={styles.MyWinnings}>{recentWinnings.rank}</Text>
                </View>
              </View>
            </View>
          </View>
        </View>
      </ImageBackground>
      <CustomTouchableOpacity onPress={handleButtonClick} style={styles.WinningTileFooter}>
        <Text style={styles.ActionButtonText}>Click to view all Leaderboard Winnings</Text>
        <Icon name={'more-arrow'} size={10} color={colors.palette.white} />
      </CustomTouchableOpacity>
    </>
  )

  return (
    <View style={styles.Container}>
      {recentWinnings ? <WinningView /> : <NoWinningView />}
    </View>
  )
})
