import React from 'react'
import { View, ImageBackground, Image } from 'react-native'
import { useNavigation } from '@react-navigation/core'
import { observer } from 'mobx-react-lite'

import { convertNumberToCommasKLC, images } from '@utils'
import { useStores } from '@models'
import { colors } from '@theme'
import { GAME_LIST_TYPE } from '@constants'
import { config } from '@config'

import { CardView } from '../card-view'
import { CustomImage, CustomText, CustomTouchableOpacity } from '../custom-native-components'
import { Icon } from '../icon'

import { styles } from './leaderboard-winnings.styles'
import { CustomGradient } from '../custom-gradient'

type DailyWinningsProps = {
  type: 'home' | 'leaderboard'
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
          showHeader: true,
        },
      },
      leftButton: {
        title: 'Withdraw now',
        navigateTo: 'CashierCommission',
        navigationParams: {},
      },
    },
    notWinButtons: {
      leftButton: {
        title: 'View Cash LBs',
        navigateTo: 'Leaderboards',
        navigationParams: {},
      },
      rightButton: {
        title: 'What are LBs?',
        navigateTo: 'BrowserView',
        navigationParams: {
          uri: config.LEADERBOARD_DETAILS,
          title: 'What are LBs?',
          showHeader: true,
        },
      },
    },
  },
  leaderboard: {
    winButtons: {
      leftButton: {
        title: 'Earn more',
        navigateTo: 'HomeCashGames',
        navigationParams: { gameListType: GAME_LIST_TYPE.CASH_GAME },
      },
      rightButton: {
        title: 'Withdraw now',
        navigateTo: 'CashierCommission',
        navigationParams: {},
      },
    },
    notWinButtons: {
      leftButton: {
        title: 'Earn more',
        navigateTo: 'HomeCashGames',
        navigationParams: { gameListType: GAME_LIST_TYPE.CASH_GAME, goBackRoute: 'Leaderboards' },
      },
      rightButton: null,
    },
  },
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
      <CustomTouchableOpacity onPress={onLeftActionPress} style={styles.WinningFooterButtonContainer}>
        <CustomText style={styles.NoWinningPlayEarnText}>Coins</CustomText>
        <ArrowIcon />
      </CustomTouchableOpacity>

      <View style={styles.Divider} />
      <CustomTouchableOpacity onPress={onRightActionPress} style={styles.WinningFooterButtonContainer}>
        <CustomText style={styles.NoWinningPlayEarnText}>Leaderboards</CustomText>
        <ArrowIcon />
      </CustomTouchableOpacity>
    </View>
  )
}
export const LeaderboardWinnings = observer((props: DailyWinningsProps) => {
  const navigation = useNavigation()
  const store = useStores()

  const { type = 'home' } = props

  const { dailyLbWinnings, lifetimeLbWinnings } = store.UserStore

  const config = buttonsConfig[type][dailyLbWinnings ? 'winButtons' : 'notWinButtons']

  const onContainerPress = () => navigation.navigate('LeaderboardUserStats')

  const NoWinningView = () => (
    <View style={styles.ImageBgContentContainer}>
      <Image source={images.image_leaderboard_daily_winnings_no_winning} style={styles.NoWinningHeaderIcon} />
      <View style={styles.NoWinningTitleContainer}>
        <CustomText style={styles.TitleText}>Play More, Rank Higher, Earn Bigger</CustomText>
        <CustomText style={styles.NoWinningSubTitleText}>Click here and view all winnings</CustomText>
      </View>
    </View>
  )

  const WinningView = () => (
    <View style={styles.ImageBgContentContainer}>
      <Image resizeMode={'contain'} source={images.image_leaderboard_daily_winnings_banner} style={styles.WinningHeaderIcon} />
      <View style={styles.WinningTitleContainer}>
        <CustomText style={styles.TitleText}>Winnings Today</CustomText>
        <CustomText style={styles.WinningSubTitleText}>Click here and view all winnings</CustomText>
      </View>
      <View style={styles.DailyEarningsContainer}>
        <Image source={images.image_money} style={styles.DailyEarningsIcon} />
        <CustomText style={styles.DailyEarningsText}>{`₹${convertNumberToCommasKLC(dailyLbWinnings)}`}</CustomText>
      </View>
    </View>
  )

  return (
    <CardView style={styles.Container} onPress={onContainerPress} isTouchable={true}>
      {/* <ImageBackground
        source={images.image_leaderboard_daily_winnings_background}
        style={styles.ImageBgStyle}
        imageStyle={styles.ImageBgImageStyle}
      >
        {lifetimeLbWinnings ? <WinningView /> : <NoWinningView />}
      </ImageBackground> */}
      <View style={styles.Layer1Container}>
        <View style={styles.RankContainer}>
          <CustomText style={styles.WinningSubTitleText}>RANK-47</CustomText>
        </View>
        <CustomText style={styles.WinningSubTitleText}>updated 30 minutes ago</CustomText>
        <View style={styles.TimeContainer}>
          <CustomText style={styles.WinningSubTitleText}>
            ENDS IN: <CustomText>1H 35M</CustomText>
          </CustomText>
        </View>
      </View>

      <CustomGradient colors={[colors.palette.grey25A, colors.palette.greyC37]} style={styles.Layer2Container}>
        <View style={styles.Layer2Sections}>
          <CustomText style={styles.CointText}>
            <CustomImage source={images['image_coin_stack_icon']} height={12} width={12}></CustomImage> 500
          </CustomText>
          <CustomText style={styles.WinningSubTitleText}>My Coins</CustomText>
        </View>
        <View style={styles.Layer2Sections}>
          <CustomText style={styles.TitleText}>
            <CustomImage source={images['image_cash']} height={12} width={12}></CustomImage> 55,000
          </CustomText>
          <CustomText style={styles.WinningSubTitleText}>Winnings</CustomText>
        </View>
        <View style={styles.Layer2Sections}>
          <View style={styles.WinningContainer}>
            <View style={styles.CupContainer}>
              <CustomImage source={images['image_award_cup']} height={14} width={14}></CustomImage>
            </View>
            <View style={styles.WinningTitleContainer}>
              <CustomText style={styles.TitleText}>55,000</CustomText>
            </View>
          </View>
          <CustomText style={styles.WinningSubTitleText}>TOP PRIZE</CustomText>
        </View>
      </CustomGradient>
      <BannerFooter config={config} />
    </CardView>
  )
})
