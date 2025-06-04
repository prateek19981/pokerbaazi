import { getImage, Lotties } from '@assets'
import {
  CustomImageBackground,
  CustomLottieView,
  CustomLottieViewRef,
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
import { observer } from 'mobx-react-lite'
import React, { useRef, useState } from 'react'
import { FadeInUp } from 'react-native-reanimated'
import { makeStyles } from './cashback-savings.nudge.style'

const Container = Device.isIOS ? CustomTouchable : CustomTouchableOpacity

export const CashbackSavingsNudge = observer(() => {
  const navigation = useNavigation()
  const store = useStores()

  const lottieRef = useRef<CustomLottieViewRef>(null)
  const [_playCount, setPlayCount] = useState(0)

  const totalCashbackSavings: Record<string, unknown> = store?.CashierStore?.totalCashbackSavings || {}
  const totalCashbackSavingsConfig = store?.AppStaticConfigStore?.cashierConfig?.totalCashbackSavings
  const isTotalCashbackSavingsNudgeEnabled = !!totalCashbackSavingsConfig?.isTotalCashbackSavingsEnabled
  const styles = makeStyles()

  const totalSavings = totalCashbackSavings?.totalSavings || 0
  const displaySaving = !!totalCashbackSavings?.displaySavings
  const totalSavingsText = `₹${convertNumberToCommasKLC(Number(totalSavings))}`
  const period = totalCashbackSavings?.period || ''

  const nudgeText = totalCashbackSavingsConfig?.savingsText?.replace('__FINANCIAL_YEAR__', period as string) || ''
  const nudgeTitle = totalCashbackSavingsConfig?.nudgeTitle || ''
  const nudgeTagText = totalCashbackSavingsConfig?.nudgeTagText || ''

  const shouldShowNudge = isTotalCashbackSavingsNudgeEnabled && displaySaving

  if (!shouldShowNudge) return null

  const handleLottieFinish = (): void => {
    try {
      setPlayCount((prev) => {
        if (prev < 1) {
          lottieRef.current?.play?.()
        }
        return prev + 1
      })
    } catch (error) {
      console.warn('Error in handleLottieFinish:', error)
    }
  }

  const handlePress = (): void => {
    try {
      trackEventCleverTap(TRACK_EVENTS.TOTAL_GIVEAWAY_WIDGET_CLICKED, store?.AuthStore, {
        source: store?.NavigationState?.currentRouteName
      })
      navigation.navigate('CashierTotalSavings')
    } catch (error) {
      console.warn('Error in handlePress:', error)
    }
  }

  return (
    <Container
      useRn={true}
      onPress={handlePress}
    >
      <CustomReanimatedShadowedView entering={FadeInUp.springify()} style={styles.ShadowContainer}>
        {nudgeTagText && nudgeTagText.length > 0 &&
          <CustomView style={styles.NewTagContainer}>
            <CustomText style={styles.NewTagText}>{nudgeTagText}</CustomText>
          </CustomView>
        }
        <CustomImageBackground source={getImage('image_tcs_bg')} resizeMode='stretch' style={styles.ImageBackground}>
          <PtShimmer duration={4000} />
          <CustomView style={styles.ImageContainer}>
            <CustomLottieView
              ref={lottieRef}
              style={styles.Image}
              source={Lotties.POTAnimationOpt}
              resizeMode={'contain'}
              loop={false}
              autoPlay={true}
              onAnimationFinish={handleLottieFinish}
            />
            <CustomView style={styles.Content}>
              <CustomView style={styles.Row}>
                <CustomText style={styles.Text}>{totalSavingsText}</CustomText>
                <CustomText style={styles.TitleText}>{nudgeTitle}</CustomText>
              </CustomView>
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
