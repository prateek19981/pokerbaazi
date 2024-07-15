import { getImage } from '@assets'
import { addCommasToNumber, getDateDiffInMilliseconds } from '@baazi-games/js-common-utils'
import { CustomFastText, CustomImage, CustomImageBackground, CustomTouchableOpacity, CustomView, TinyCarouselReanimated } from '@components'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { useTheme } from '@theme'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { ReactElement, useRef } from 'react'
import { StyleProp, TextStyle, ViewStyle } from 'react-native'
import { ofcRewardStakesConfig } from '../../../ofc-all-cash-rewards'
import { OfcRewardsProgressBar } from './components/ofc-missions-progress-bar'
import { makeStyles } from './home-screen-ofc-rewards.styles'

interface HomeScreenOfcRewardsProps {
  HeaderComponent: ReactElement
  containerStyle: ViewStyle | ViewStyle[]
  PlotlineWidgetTop: ReactElement | null
  PlotlineWidgetBottom: ReactElement | null
}

const secondsToHms = (time) => {
  const hour = Math.round(time / 3600)
  const min = Math.round((time % 3600) / 60)

  const hDisplay = hour > 0 ? hour + (hour === 1 ? ' hr ' : ' hrs ') : ''
  const mDisplay = min > 0 && !hDisplay ? min + (min === 1 ? ' min ' : ' mins ') : ''
  return hDisplay + mDisplay
}

export const HomeScreenOfcRewards = observer((props: HomeScreenOfcRewardsProps) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const { HeaderComponent, containerStyle, PlotlineWidgetTop, PlotlineWidgetBottom } = props

  const navigation = useNavigation()
  const store = useStores()
  const { coinsProgressiveData } = store.OfcRewardsStore

  const navigateToPromotionScreen = useRef((category) => {
    navigation.navigate('OfcPromotionScreen', { selectedCategory: category })
  }).current

  const renderItem = ({ item }) => {
    const itemStakeConfig = ofcRewardStakesConfig[item.category] || {}
    const stakeTextStyle: StyleProp<TextStyle> = {
      color: itemStakeConfig.textColor,
    }
    const stakeContainerStyle: StyleProp<ViewStyle> = {
      backgroundColor: itemStakeConfig.backgroundColor,
    }
    const stakeContainerBorder: StyleProp<ViewStyle> = {
      borderColor: itemStakeConfig.textColor,
      borderWidth: 0.2
    }
    const rewardEndsAt = item.rewardEndsAt
    const remainingTime = getDateDiffInMilliseconds(Date.now(), rewardEndsAt)
    const expiryTimeText = secondsToHms(Math.floor(remainingTime / 1000))

    const onCardPress = () => {
      navigateToPromotionScreen(item.category)
      trackEventCleverTap(
        TRACK_EVENTS.HOME_SCREEN_ITEM_CLICKED, store.AuthStore, {
          bannerName: "Ofp_Home_Progress",
          stake_category: item.category,
          coins: item.coinBalance,
          slabs: item.achievedSlabs.toString()
        }
      )
    }

    return (
      <CustomTouchableOpacity style={styles.ItemContainer} onPress={onCardPress} activeOpacity={0.8}>
        <CustomView style={styles.HeaderContainer}>
          <CustomImage source={getImage('image_cash_money_rupee')} style={styles.MoneyIcon} />
          <CustomView style={styles.HeadingTextContainer}>
            <CustomView style={styles.RowCenter}>
              <CustomFastText style={styles.HeadingText}>{'Earn '}</CustomFastText>
              <CustomImage source={getImage('coin_balance')} style={styles.CoinsIcon} />
              <CustomFastText style={styles.HeadingBoldText}>{` ${addCommasToNumber(item.coinsToBeEarned)} coins `}</CustomFastText>
              <CustomFastText style={styles.HeadingText}>{'more'}</CustomFastText>
            </CustomView>
            <CustomFastText style={styles.SubHeadingText}>{`& unlock ${item.cashbackPercent}% cashback in your wallet`}</CustomFastText>
          </CustomView>
        </CustomView>

        <CustomView style={styles.ProgressBarContainer}>
          <OfcRewardsProgressBar approachingSlab={item.approachingSlab} achievedSlabs={item.achievedSlabs} coinBalance={item.coinBalance} />
        </CustomView>

        {expiryTimeText ? (
          <CustomImageBackground source={getImage('ofc_expiry_time_bg')} style={styles.ExpiringTimeBg} contentFit={'fill'}>
            <CustomFastText style={styles.ExpiringText}>
              {'Expiring in '}
              <CustomFastText style={[styles.ExpiringText, styles.ExpiringTime]}>{expiryTimeText}</CustomFastText>
            </CustomFastText>
          </CustomImageBackground>
        ) : null}

        <CustomView style={[styles.StakeContainer, stakeContainerStyle, stakeContainerBorder]}>
          <CustomFastText style={[styles.OfcRewardsStakeText, stakeTextStyle]}>{item.category}</CustomFastText>
        </CustomView>
      </CustomTouchableOpacity>
    )
  }

  if (!coinsProgressiveData || coinsProgressiveData.length < 1) {
    return null
  }

  return (
    <>
      {PlotlineWidgetTop}
      <CustomView style={containerStyle}>
        {HeaderComponent}
        {coinsProgressiveData.length === 1
          ? renderItem({ item: coinsProgressiveData[0] })
          : null
        }
        {coinsProgressiveData.length > 1
          ? <TinyCarouselReanimated
              items={coinsProgressiveData}
              renderItem={renderItem}
              autoplay={false}
              showPaginationDots={coinsProgressiveData.length > 1}
              paginationStyle={styles.PaginationDots}
              height={220}
              loop={false}
              paginationDotActiveScale={1.3}
              paginationDotInactiveScale={1.1}
            />
          : null
        }
      </CustomView>
      {PlotlineWidgetBottom}
    </>
  )
})
