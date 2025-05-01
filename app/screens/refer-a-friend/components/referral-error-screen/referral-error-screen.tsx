import { getImage } from '@assets'
import { CustomImage, CustomText, CustomTouchableOpacity, CustomView, ScreenHeader } from '@components'
import { config } from '@config'
import { useNavigation } from '@react-navigation/native'
import { Logger } from '@services'
import { colors } from '@theme'

import { deeplinkNavigate, REDIRECTION_TYPE } from '@utils'
import React, { FC, useEffect, useRef } from 'react'

import { styles } from './referral-error-screen.styles'

interface ReferralErrorScreenProps {
  detail?: string
  actionText?: string
  onMount?: () => void
  blockedMessageCode?: string
}

export const ReferralErrorScreen: FC<ReferralErrorScreenProps> = (props) => {
  const navigation = useNavigation()
  const { detail, actionText, onMount = null, blockedMessageCode } = props

  useEffect(() => {
    try {
      onMount && onMount?.()
    } catch (e) {
      Logger.log('ReferralErrorScreen Mount callback error:', JSON.stringify(e))
    }
  }, [])

  const onMailPress = useRef(() => {
    const navigationItem = {
      redirectionType: REDIRECTION_TYPE.SEND_MAIL,
      redirectionParams: {
        redirectionUrl: config.SUPPORT_CONFIG.EMAIL_ID
      }
    }
    deeplinkNavigate(navigationItem)
  }).current

  const handleNavigateToHome = useRef(() => {
    navigation.navigate('Home')
  }).current

  return (
    <CustomView style={styles.ScreenContainer}>
      <ScreenHeader backButtonColor={colors.inverseBlackWhiteColor} containerStyle={styles.HeaderContainer} />
      <CustomView style={styles.Container}>
        <CustomImage
          contentFit={'contain'}
          style={styles.CustomLottieView}
          source={getImage('image_referral_empty_screen')}
        />
        {detail && <CustomText style={styles.ErrorDetail}>{`${detail}`}</CustomText>}
        {blockedMessageCode === 'RAEO000003'
          ? (
            <CustomText style={styles.EmptyListContactUsText}>
              Email us at{' '}
              <CustomText style={styles.ContactUsMail} onPress={onMailPress}>
                {config.SUPPORT_CONFIG.EMAIL_ID}
              </CustomText>{' '}
              to know more
            </CustomText>
          )
          : null}
        {actionText && (
          <CustomTouchableOpacity style={styles.ButtonContainer} onPress={handleNavigateToHome}>
            <CustomText style={styles.ButtonText}>{actionText}</CustomText>
          </CustomTouchableOpacity>
        )}
      </CustomView>
    </CustomView>
  )
}
