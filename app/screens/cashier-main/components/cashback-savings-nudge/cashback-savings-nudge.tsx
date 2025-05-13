import { observer } from 'mobx-react-lite'
import React from 'react'
import {
  CustomImage,
  CustomReanimatedShadowedView,
  CustomText,
  CustomTouchable,
  CustomTouchableOpacity,
  CustomView,
  Icon
} from '@components'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { colors } from '@theme'
import { convertNumberToCommasKLC, Device, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { FadeInUp } from 'react-native-reanimated'
import { makeStyles } from './cashback-savings.nudge.style'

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
    <CustomReanimatedShadowedView entering={FadeInUp.springify()} style={styles.NudgeContainer}>
      <Container
        useRn={true}
        onPress={() => {
          trackEventCleverTap(TRACK_EVENTS.TOTAL_GIVEAWAY_WIDGET_CLICKED, store?.AuthStore, {
            source: store.NavigationState.currentRouteName
          })
          navigation.navigate('CashierTotalSavings')
        }}
        style={styles.Container}
      >
        <CustomImage source={{ uri: nudgeImage }} style={styles.Image} />
        <CustomView style={styles.Content}>
          <CustomView style={styles.Row}>
            <CustomText style={styles.Text}>{totalSavingsText}</CustomText>
            <CustomTouchableOpacity style={styles.InfoIcon}>
              <Icon name={'ios-arrow-forward'} size={16} color={colors.palette.blackOO} />
            </CustomTouchableOpacity>
          </CustomView>
          <CustomText style={styles.SubText}>{nudgeText}</CustomText>
        </CustomView>
      </Container>
    </CustomReanimatedShadowedView>
  )
})
