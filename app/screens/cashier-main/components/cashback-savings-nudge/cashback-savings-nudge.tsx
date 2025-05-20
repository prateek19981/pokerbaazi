import { observer } from 'mobx-react-lite'
import React from 'react'
import {
  CustomImage,
  CustomImageBackground,
  CustomReanimatedShadowedView,
  CustomText,
  CustomTouchable,
  CustomTouchableOpacity,
  CustomView,
  Icon,
  PtShimmer
} from '@components'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { colors } from '@theme'
import { convertNumberToCommasKLC, Device, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { FadeInUp } from 'react-native-reanimated'
import { makeStyles } from './cashback-savings.nudge.style'
import { getImage } from '@assets'

const Container = Device.isIOS ? CustomTouchable : CustomTouchableOpacity

export const CashbackSavingsNudge = observer(() => {
  const navigation = useNavigation()
  const store = useStores()

  const totalCashbackSavings: Record<string, unknown> = store.CashierStore.totalCashbackSavings || {}
  const totalCashbackSavingsConfig = store.AppStaticConfigStore.cashierConfig?.totalCashbackSavings
  const isTotalCashbackSavingsNudgeEnabled = !!totalCashbackSavingsConfig?.isTotalCashbackSavingsEnabled
  const styles = makeStyles()

  const totalSavings = totalCashbackSavings?.totalSavings || 0
  const displaySaving = !!totalCashbackSavings?.displaySavings
  const totalSavingsText = `₹${convertNumberToCommasKLC(Number(totalSavings))}`
  const period = totalCashbackSavings?.period

  const nudgeText = totalCashbackSavingsConfig?.savingsText?.replace('__FINANCIAL_YEAR__', period as string)
  const nudgeImage = totalCashbackSavingsConfig?.nudgeImageLink

  const shouldShowNudge = isTotalCashbackSavingsNudgeEnabled && displaySaving

  if (!shouldShowNudge) return null

  return (
    <Container
      useRn={true}
      onPress={() => {
        trackEventCleverTap(TRACK_EVENTS.TOTAL_GIVEAWAY_WIDGET_CLICKED, store?.AuthStore, {
          source: store.NavigationState.currentRouteName
        })
        navigation.navigate('CashierTotalSavings')
      }}
    >
      <CustomReanimatedShadowedView entering={FadeInUp.springify()} style={styles.ShadowContainer}>
        <CustomImageBackground source={getImage('image_tcs_bg')} resizeMode='stretch' style={styles.ImageBackground}>
          <CustomView style={styles.ImageContainer}>
            <PtShimmer shimmerStyle={styles.SlideAnimation} />
            <CustomImage source={{ uri: nudgeImage }} style={styles.Image} />
            <CustomView style={styles.Content}>
              <CustomText style={styles.Text}>{totalSavingsText}</CustomText>
              <CustomText style={styles.SubText}>{nudgeText}</CustomText>
            </CustomView>
            <CustomTouchableOpacity style={styles.InfoIcon}>
              <Icon name={'ios-arrow-forward'} size={16} color={colors.palette.blackOO} />
            </CustomTouchableOpacity>
          </CustomView>
        </CustomImageBackground>
      </CustomReanimatedShadowedView>
    </Container>
  )
})
