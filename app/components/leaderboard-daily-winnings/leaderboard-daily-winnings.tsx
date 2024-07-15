import React from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/core'
import { observer } from 'mobx-react-lite'

import { convertNumberToCommasKLC, images } from '@utils'
import { useStores } from '@models'
import { colors } from '@theme'
import { GAME_LIST_TYPE } from '@constants'
import { config } from '@config'

import { CardView } from '../card-view'
import { CustomImage, CustomImageBackground, CustomText, CustomTouchableOpacity } from '../custom-native-components'
import { Icon } from '../icon'

import { styles } from './leaderboard-daily-winnings.styles'

type DailyWinningsProps = {
  type : 'home' | 'leaderboard'
}

const buttonsConfig = {
  home: {
    winButtons: {
      rightButton: {
        title: 'What are LBs?',
        navigateTo: 'BrowserView',
        navigationParams: {
          uri: config.LEADERBOARD_DETAILS,
          title: 'What are LBs?',
          showHeader: true
        }
      },
      leftButton: {
        title: 'Withdraw now',
        navigateTo: 'CashierWithdrawFunds',
        navigationParams: {}
      },
    },
    notWinButtons: {
      leftButton: {
        title: 'View Cash LBs',
        navigateTo: 'Leaderboards',
        navigationParams: {}
      },
      rightButton: {
        title: 'What are LBs?',
        navigateTo: 'BrowserView',
        navigationParams: {
          uri: config.LEADERBOARD_DETAILS,
          title: 'What are LBs?',
          showHeader: true
        }
      },
    }
  },
  leaderboard: {
    winButtons: {
      leftButton: {
        title: 'Earn more',
        navigateTo: 'HomeCashGames',
        navigationParams: { gameListType: GAME_LIST_TYPE.CASH_GAME }
      },
      rightButton: {
        title: 'Withdraw now',
        navigateTo: 'CashierWithdrawFunds',
        navigationParams: {}
      },
    },
    notWinButtons: {
      leftButton: {
        title: 'Earn more',
        navigateTo: 'HomeCashGames',
        navigationParams: { gameListType: GAME_LIST_TYPE.CASH_GAME, goBackRoute: 'Leaderboards' }
      },
      rightButton: null
    }
  }
}

const ArrowIcon = () => <Icon name={'more-arrow'} size={10} color={colors.palette.blue67} />

const BannerFooter = ({ config }) => {
  const navigation = useNavigation()

  const onLeftActionPress = () => {
    navigation.navigate(config.leftButton.navigateTo, config.leftButton.navigationParams)
  }

  const onRightActionPress = () => {
    navigation.navigate(config.rightButton.navigateTo, config.rightButton.navigationParams)
  }

  return (
    <View style={styles.TileFooter}>
      {
        config.leftButton
          ? <CustomTouchableOpacity onPress={onLeftActionPress} style={styles.WinningFooterButtonContainer}>
            <CustomText style={styles.NoWinningPlayEarnText}>{config.leftButton.title}</CustomText>
            <ArrowIcon />
          </CustomTouchableOpacity> : null
      }
      {config.rightButton
        ? (
          <>
            <View style={styles.Divider} />
            <CustomTouchableOpacity onPress={onRightActionPress} style={styles.WinningFooterButtonContainer}>
              <CustomText style={styles.NoWinningPlayEarnText}>{config.rightButton.title}</CustomText>
              <ArrowIcon />
            </CustomTouchableOpacity>
          </>
          ) : null
      }
    </View>
  )
}
export const LeaderboardDailyWinnings = observer((props: DailyWinningsProps) => {
  const navigation = useNavigation()
  const store = useStores()

  const { type = 'home' } = props

  const { dailyLbWinnings, lifetimeLbWinnings } = store.UserStore

  const config = buttonsConfig[type][dailyLbWinnings ? 'winButtons' : 'notWinButtons']

  const onContainerPress = () => navigation.navigate('LeaderboardUserStats')

  const NoWinningView = () => (
    <View style={styles.ImageBgContentContainer}>
      <CustomImage source={images.image_leaderboard_daily_winnings_no_winning} style={styles.NoWinningHeaderIcon} />
      <View style={styles.NoWinningTitleContainer}>
        <CustomText style={styles.TitleText}>Play More, Rank Higher, Earn Bigger</CustomText>
        <CustomText style={styles.NoWinningSubTitleText}>Click here and view all winnings</CustomText>
      </View>
    </View>
  )

  const WinningView = () => (
    <View style={styles.ImageBgContentContainer}>
      <CustomImage contentFit={'contain'} source={images.image_leaderboard_daily_winnings_banner} style={styles.WinningHeaderIcon} />
      <View style={styles.WinningTitleContainer}>
        <CustomText style={styles.TitleText}>Winnings Today</CustomText>
        <CustomText style={styles.WinningSubTitleText}>Click here and view all winnings</CustomText>
      </View>
      <View style={styles.DailyEarningsContainer}>
        <CustomImage source={images.image_money} style={styles.DailyEarningsIcon} />
        <CustomText style={styles.DailyEarningsText}>{`₹${convertNumberToCommasKLC(dailyLbWinnings)}`}</CustomText>
      </View>
    </View>
  )

  return (
    <CardView style={styles.Container} onPress={onContainerPress} isTouchable={true}>
        <CustomImageBackground
          source={ images.image_leaderboard_daily_winnings_background}
          style={styles.ImageBgStyle}
          imageStyle={styles.ImageBgImageStyle}
        >
          {lifetimeLbWinnings ? <WinningView /> : <NoWinningView />}
        </CustomImageBackground>
      <BannerFooter config={config}/>
    </CardView>
  )
})
