import React from 'react'
import { View, ImageBackground, Image } from 'react-native'
import { useNavigation } from '@react-navigation/core'
import { observer } from 'mobx-react-lite'

import { CustomText, CustomTouchableOpacity, Icon } from '@components'
import { addCommasToNumber, formatDateRange, images } from '@utils'
import { useStores } from '@models'
import { colors } from '@theme'
import { GAME_LIST_TYPE } from '@constants'

import { styles } from './recents-winnings.styles'

interface RecentWinningsProps{
  title:string,
  promotionType:string
  selectedPromotionIndex:number
}

export const RecentWinnings = observer((props:RecentWinningsProps) => {
  const navigation = useNavigation()
  const store = useStores()
  const { title, promotionType, selectedPromotionIndex } = props

  const { recentWinnings } = store.LeaderboardStore.cashLeaderboardData.find(leaderboard => leaderboard.promotionType === promotionType) || {}

  const handleButtonClick = () => navigation.navigate('CompleteLeaderboardListing', { promotionType, selectedPromotionIndex })

  const onNoWinningsPress = () => navigation.navigate('HomeCashGames', {
    gameListType: GAME_LIST_TYPE.CASH_GAME,
    goBackRoute: 'CashLeaderboardListing',
    goBackRouteParams: { title, promotionType, selectedPromotionIndex }
  })

  const NoWinningView = () => (
    <CustomTouchableOpacity onPress={onNoWinningsPress}>
      <ImageBackground source={images.image_recent_winning_bg} style={styles.ImageBgStyle}>
        <View style={styles.ImageBgContentContainer}>
          <Image source={images.image_no_winning} style={styles.NoWinningHeaderIcon} />
          <View style={styles.NoWinningTitleContainer}>
            <CustomText style={styles.NoWinningSubTitleText}>No winnings yet,</CustomText>
            <CustomText style={styles.NoWinningSubTitleText}>Keep playing, keep winning!</CustomText>
          </View>
        </View>
      </ImageBackground>
    </CustomTouchableOpacity>
  )

  const WinningView = () => (
    <>
      <ImageBackground source={images.image_recent_winning_bg} style={styles.ImageBigBgStyle}>
        <View style={styles.ImageBgContentContainer}>
          <Image resizeMode={'contain'} source={images.image_winnings} style={styles.WinningHeaderIcon} />
          <View style={styles.WinningTitleContainer}>
            <View style={styles.WinningDateContainer}>
              <CustomText style={styles.WinningHeaderText}>
                Winnings for <CustomText style={styles.WinningHeaderDate}>{formatDateRange(recentWinnings.start_date, recentWinnings.end_date)}</CustomText>
              </CustomText>
            </View>
            <View style={styles.MyWinningContainer}>
              <View style={styles.WinningItemContainer}>
                <CustomText style={styles.MyWinningsText}>My winnings</CustomText>
                <View style={styles.MyWinningDetailContainer}>
                  <Image source={images.image_leaderboard_money} style={styles.MoneyImage} />
                  <CustomText style={styles.MyWinnings}>{addCommasToNumber(recentWinnings.prize)}</CustomText>
                </View>
              </View>
              <View style={styles.WinningItemContainer}>
                <CustomText style={styles.MyWinningsText}>My Rank</CustomText>
                <View style={styles.MyWinningDetailContainer}>
                  <Image source={images.image_leaderboard_rank} style={styles.MoneyImage} />
                  <CustomText style={styles.MyWinnings}>{recentWinnings.rank}</CustomText>
                </View>
              </View>
            </View>
          </View>
        </View>
      </ImageBackground>
      <CustomTouchableOpacity onPress={handleButtonClick} style={styles.WinningTileFooter}>
        <CustomText style={styles.ActionButtonText}>Click to view all Leaderboard Winnings</CustomText>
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
