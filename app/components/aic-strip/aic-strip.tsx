import { getImage } from '@assets'
import {
  AicTimer,
  CustomButton,
  CustomImage,
  CustomImageBackground,
  CustomLinearGradient,
  CustomText,
  CustomTouchable,
  CustomView,
  Icon
} from '@components'
import React, { useEffect, useState } from 'react'
import { makeStyles } from './aic-strip.styles'
import { colors } from '@theme'
import { getDifferenceInDays, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useNavigation } from '@react-navigation/native'
import { GAME_LIST_TYPE } from '@constants'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'

interface AicStripProps {
  isFromHomeScreen?: boolean
  membershipExpiryDate: string
  isPowerActive: boolean
  powerUpEndTime: string
  totalBenefits?: number
  isAicMember: boolean
}

export const AicStrip: React.FC<AicStripProps> = observer((props: AicStripProps) => {
  const styles = makeStyles(colors)
  const { membershipExpiryDate, isPowerActive, powerUpEndTime, totalBenefits, isFromHomeScreen = false, isAicMember } = props
  const store = useStores()
  const { showAicBuyingModal } = store.AICStore
  const [isButtonLoading, setIsButtonLoading] = useState(false)
  const { startShowRenewDays, stopShowRenewDaysHome } = store.AppStaticConfigStore.aicConfig || {}

  const daysLeftInExpiry = membershipExpiryDate ? Math.ceil(getDifferenceInDays(membershipExpiryDate)) : 0
  const [isPowerupActive, setIsPowerupActive] = useState(isPowerActive)
  const isNearExpiry = daysLeftInExpiry <= startShowRenewDays
  const stopRenewDate = stopShowRenewDaysHome + daysLeftInExpiry <= 0 // Show Expired state only for stopShowRenewDaysHome days after membership expired

  const navigation = useNavigation()

  const onRenewPress = async (): Promise<void> => {
    trackEventCleverTap(TRACK_EVENTS.AIC_WIDGET_CLICKED, store.AuthStore, {
      source: isFromHomeScreen ? 'home' : 'wallet',
      widget_type: daysLeftInExpiry > 0 ? 'membership_near_expiry' : 'membership_expired',
      aic_member: true
    })
    setIsButtonLoading(true)
    await showAicBuyingModal()
    setIsButtonLoading(false)
  }

  const onPressContainer = (): void => {
    if (isPowerActive) navigation.navigate('HomeCashGames', { gameListType: GAME_LIST_TYPE.CASH_GAME })
    else if (isNearExpiry) onRenewPress()
    else if (isAicMember) {
      if (daysLeftInExpiry <= 0) {
        navigation.navigate('AICScreen')
      } else {
        navigation.navigate('AICDashboard')
      }
    }
  }
  useEffect(() => {
    setIsPowerupActive(isPowerActive)
  }, [isPowerActive])

  if ((!isPowerupActive && !isNearExpiry) || !isAicMember) return
  if (isFromHomeScreen && stopRenewDate) return

  const primaryText = isPowerupActive
    ? 'Power-Up Active'
    : isNearExpiry
      ? daysLeftInExpiry <= 0 ? 'Membership Expired' : `Membership Expires ${daysLeftInExpiry > 1 ? `in ${daysLeftInExpiry} Days` : 'Today'}`
      : `₹${totalBenefits} saved with ALL-IN CLUB`

  const renderText = (str): React.JSX.Element => {
    const regex = /(₹\d+\.\d+|₹\d+)/g
    const parts = str.split(regex)
    return parts.map((part, index) => {
      if (part?.match(regex)) {
        return (
          <CustomText key={index} style={isPowerupActive ? {} : styles.GoldText}>
            {part}
          </CustomText>
        )
      } else {
        return <CustomText key={index}>{part}</CustomText>
      }
    })
  }

  return (
    <CustomView style={isFromHomeScreen ? styles.MainContainer : {}} >
      <CustomTouchable onPress={onPressContainer}>
        <CustomLinearGradient
          style={styles.GradientContainer}
          colors={isFromHomeScreen ? [colors.palette.whiteF3, colors.palette.whiteF3] : [colors.palette.brown200, colors.palette.orange61]} // colors for the gradient
          start={{ x: 0, y: 0 }} // starting position of the gradient
          end={{ x: 1, y: 0 }} // ending position of the gradient (90deg)
        >
          <CustomImageBackground source={getImage('image_aic_card_right_left_lines_bg')} style={styles.Container} resizeMode='stretch'>
            <CustomView style={styles.Row}>
              <CustomImage source={getImage('image_aic_logo_glow')} style={styles.Icon} />
              <CustomText style={[styles.PrimaryText, isFromHomeScreen ? styles.GreyText : {}]}>{renderText(primaryText)}</CustomText>
            </CustomView>
            <CustomView style={styles.Row}>
              {isPowerupActive
                ? (
                  <CustomView style={[styles.TimerContainer, isFromHomeScreen && styles.YellowBackground]}>
                    <Icon
                      name={'watch'}
                      color={isFromHomeScreen ? colors.palette.yellowB5 : colors.palette.orange}
                      size={9}
                      style={styles.ClockIcon}
                    />
                    <AicTimer
                      screenId={'AicTimerHome'}
                      cooldownDate={powerUpEndTime}
                      timerEndHandler={() => {
                        store.UserStore.getActivePromotions('Wallet', { aic_member_data: true })
                        setIsPowerupActive(false)
                      }}
                      timerTextStyle={[styles.TimerText, isFromHomeScreen ? styles.YellowText : {}]}
                    />
                    <CustomText style={[styles.TimerText, isFromHomeScreen ? styles.YellowText : {}]}>{' left'}</CustomText>
                  </CustomView>
                )
                : isNearExpiry
                  ? (
                    <CustomButton title={'Renew now'} titleStyle={[styles.PrimaryText, isFromHomeScreen && styles.YellowText]} containerStyle={styles.RenewButtonContainer} isLoading={isButtonLoading} loaderColor={isFromHomeScreen ? colors.palette.yellowB5 : colors.palette.white}/>
                  )
                  : null}
              <Icon name={'ios-arrow-forward'} size={14} color={isFromHomeScreen ? colors.palette.grey373 : colors.palette.white} style={styles.MoreIcon} />
            </CustomView>
          </CustomImageBackground>
        </CustomLinearGradient>
      </CustomTouchable>
    </CustomView>
  )
})
