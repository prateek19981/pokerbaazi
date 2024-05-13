import { getImage } from '@assets'
import { addCommasToNumber, getDateDiffInMilliseconds } from '@baazi-games/js-common-utils'
import {
  CustomImage,
  CustomImageBackground,
  CustomText,
  CustomTouchableOpacity,
  CustomView,
  TinyCarouselReanimated
} from '@components'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { useTheme } from '@theme'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { ReactElement } from 'react'
import { ViewStyle } from 'react-native'
import { ofcRewardStakesConfig } from '../../../ofc-all-cash-rewards'
import { OfcRewardsProgressBar } from './components/ofc-missions-progress-bar'
import { makeStyles } from './home-screen-ofc-rewards.styles'

interface HomeScreenOfcRewardsProps {
  HeaderComponent: ReactElement
  containerStyle: ViewStyle | ViewStyle[]
  PlotlineWidgetTop: ReactElement
  PlotlineWidgetBottom: ReactElement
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
  const navigateToPromotionScreen = (category) => {
    navigation.navigate('OfcPromotionScreen', { selectedCategory: category })
  }

  const renderItem = ({ item }) => {
    const itemStakeConfig = ofcRewardStakesConfig[item.category] || {}
    const stakeTextStyle = {
      color: itemStakeConfig.textColor,
    }
    const stakeContainerStyle = {
      backgroundColor: itemStakeConfig.backgroundColor,
    }
    const stakeContainerBorder = {
      borderColor: itemStakeConfig.textColor,
      borderWidth: 0.2
    }
    const rewardEndsAt = item.rewardEndsAt
    const remainingTime = getDateDiffInMilliseconds(Date.now(), rewardEndsAt)
    const expiryTimeText = secondsToHms(Math.floor(remainingTime / 1000))

    return (
      <CustomTouchableOpacity style={styles.ItemContainer} onPress={() => {
        navigateToPromotionScreen(item.category)
        trackEventCleverTap(
          TRACK_EVENTS.HOME_SCREEN_ITEM_CLICKED, store.AuthStore, {
            bannerName: "Ofp_Home_Progress",
            stake_category: item.category,
            coins: item.coinBalance,
            slabs: item.achievedSlabs.toString()

          }) }} activeOpacity={0.8}>
        <CustomView style={styles.HeaderContainer}>
          <CustomImage source={getImage('image_cash_money_rupee')} style={styles.MoneyIcon} />
          <CustomView style={styles.HeadingTextContainer}>
            <CustomView style={styles.RowCenter}>
              <CustomText style={styles.HeadingText}>{'Earn '}</CustomText>
              <CustomImage source={getImage('coin_balance')} style={styles.CoinsIcon} />
              <CustomText style={styles.HeadingBoldText}>{` ${addCommasToNumber(item.coinsToBeEarned)} coins `}</CustomText>
              <CustomText style={styles.HeadingText}>{'more'}</CustomText>
            </CustomView>
            <CustomText style={styles.SubHeadingText}>{`& unlock ${item.cashbackPercent}% cashback in your wallet`}</CustomText>
          </CustomView>
        </CustomView>

        <CustomView style={styles.ProgressBarContainer}>
          <OfcRewardsProgressBar approachingSlab={item.approachingSlab} achievedSlabs={item.achievedSlabs} coinBalance={item.coinBalance} />
        </CustomView>

        {!!expiryTimeText && (
          <CustomImageBackground source={getImage('ofc_expiry_time_bg')} style={styles.ExpiringTimeBg} resizeMode={'stretch'}>
            <CustomText style={styles.ExpiringText}>
              {'Expiring in '}
              <CustomText style={styles.ExpiringTime}>{expiryTimeText}</CustomText>
            </CustomText>
          </CustomImageBackground>
        )}

        <CustomView style={[styles.StakeContainer, stakeContainerStyle, stakeContainerBorder]}>
          <CustomText style={[styles.OfcRewardsStakeText, stakeTextStyle]}>{item.category}</CustomText>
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
        {coinsProgressiveData.length === 1 && renderItem({ item: coinsProgressiveData[0] })}
        {coinsProgressiveData.length > 1 && <TinyCarouselReanimated
          items={coinsProgressiveData}
          renderItem={renderItem}
          autoplay={false}
          showPaginationDots={coinsProgressiveData.length > 1}
          paginationStyle={styles.PaginationDots}
          height={220}
          loop={false}
          paginationDotActiveScale={1.3}
          paginationDotInactiveScale={1.1}
        />}
      </CustomView>
      {PlotlineWidgetBottom}
    </>
  )
})
