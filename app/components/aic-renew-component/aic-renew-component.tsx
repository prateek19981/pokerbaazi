import React, { useState } from 'react'
import { CustomButton, CustomImage, CustomImageBackground, CustomText, CustomTouchableOpacity, CustomView } from '@components'
import { ImageStyle } from 'react-native'
import { makeStyles } from './aic-renew-component.styles'
import { colors } from '@theme'
import { getImage } from '@assets'
import { getDifferenceInDays, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useNavigation } from '@react-navigation/native'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'

interface AicRenewComponentProps {
  isAicMember: boolean
  expiryDate?: string
  amountSaved?: number
  containerStyle?: ImageStyle
  isFromWithdrawScreen?: boolean
}

export const AicRenewComponent: React.FC<AicRenewComponentProps> = observer((props: AicRenewComponentProps) => {
  const styles = makeStyles(colors)
  const { isAicMember, expiryDate = '', amountSaved = 0, containerStyle, isFromWithdrawScreen = false } = props

  const navigation = useNavigation()
  const store = useStores()
  const [isButtonLoading, setIsButtonLoading] = useState(false)

  const { isAicEnabled } = store.AppStaticConfigStore.aicConfig
  const { startShowRenewDays } = store.AppStaticConfigStore.aicConfig || {}
  const { showAicBuyingModal } = store.AICStore

  const isAicRenewEnabled = !expiryDate || getDifferenceInDays(expiryDate) < startShowRenewDays

  const daysLeft = !expiryDate ? 0 : Math.ceil(getDifferenceInDays(expiryDate))
  const primaryText = isAicMember ? daysLeft > 0 ? `ALL-IN CLUB Membership Expires ${daysLeft > 1 ? `in ${daysLeft} Days` : 'Today'}` : 'ALL-IN CLUB Membership Expired' : 'Make FREE Withdrawals'
  const secondaryText = isAicMember
    ? isFromWithdrawScreen
      ? `₹${+(+amountSaved)?.toFixed(2)} processing fees saved on withdrawals\nRenew to continue enjoying the privilege`
      : (amountSaved > 0 ? `₹${+(+amountSaved)?.toFixed(2)} saved with ALL-IN CLUB\n` : '') + 'Renew to continue enjoying the privilege'
    : 'Join ALL-IN CLUB and save big on withdrawal processing fees.'

  const onRenewPress = async (): Promise<void> => {
    trackEventCleverTap(TRACK_EVENTS.AIC_WIDGET_CLICKED, store.AuthStore, {
      source: store.NavigationState.currentRouteName,
      widget_type: daysLeft > 0 ? 'membership_near_expiry' : 'membership_expired',
      aicMember: true
    })
    setIsButtonLoading(true)
    await showAicBuyingModal()
    setIsButtonLoading(false)
  }

  const RenewRightComponent: React.FC = () => (
    <CustomView style={styles.RightRenewContainer}>
      <CustomView style={styles.LogoContainer}>
        <CustomImage source={getImage('image_aic_logo')} style={styles.LogoIcon} />
      </CustomView>
      <CustomButton containerStyle={styles.RenewButton} title='Renew' titleStyle={styles.RenewText} onPress={onRenewPress} isLoading={isButtonLoading}/>
    </CustomView>
  )
  const NonMemberRightComponent: React.FC = () => (
    <CustomView style={styles.RightContainer}>
      <CustomImage source={getImage('image_aic_logo')} style={styles.LogoLargeIcon} />
    </CustomView>
  )

  const renderText = (text: string): React.JSX.Element[] => {
    const regex = isAicMember ? /(₹\d+\.\d+|₹\d+)/g : /(₹\d+\.\d+|₹\d+|ALL-IN CLUB)/g
    const parts = text.split(regex)
    return parts.map((part, index) => {
      if (part?.match(regex)) {
        return (
          <CustomText key={index} style={isAicMember ? styles.GoldText : styles.Bold}>
            {part}
          </CustomText>
        )
      } else {
        return <CustomText key={index}>{part}</CustomText>
      }
    })
  }

  if ((!isAicEnabled && !isAicMember) || !(!isAicMember || isAicRenewEnabled)) {
    return null
  }

  return (
    <CustomImageBackground
      style={[styles.Container, containerStyle]}
      source={getImage(isAicMember ? 'image_aic_card_top_star_bg' : 'image_aic_card_no_star_bg')}
      resizeMode={'stretch'}
    >
      <CustomView style={styles.LeftContainer}>
        <CustomText style={styles.PrimaryText}>{primaryText}</CustomText>
        <CustomText style={styles.SecondaryText}>{renderText(secondaryText)}</CustomText>
        {!isAicMember && <CustomTouchableOpacity onPress={() => navigation.navigate('AICScreen')}><CustomText style={styles.KnowMoreText}>Know More</CustomText></CustomTouchableOpacity>}
      </CustomView>
      {!isAicMember ? <NonMemberRightComponent /> : <RenewRightComponent />}
    </CustomImageBackground>
  )
})
