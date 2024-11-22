import { SwipeModal } from '@baazi-games/rn-components-swipe-modal'
import React from 'react'
import { CustomButton } from '../custom-button'
import { CustomImage, CustomText, CustomView } from '../custom-native-components'
import { ReKycTimer } from '../re-kyc-timer'
import { makeStyles } from './re-kyc-modal.styles'
import { getImage } from '@assets'
import { useStores } from '@models'
import { RE_KYC_STATUS } from '@constants'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
export const ReKycModal: React.FC = observer(() => {
  const store = useStores()
  const { reKycDate, updateReKycModalDate } = store.AppStateStore
  const { kycConfig } = store.AppStaticConfigStore
  const navigation = useNavigation()
  const { updateIsReKycModalOpen, isReKycModalOpen, reKycStatus } = store.UserStore
  const { firstName } = store.UserStore.personalInformation
  const currentRouteName = store.NavigationState.currentRouteName
  if (!reKycStatus || (currentRouteName != 'Home' && currentRouteName != 'Cashier')) return
  const onModalHide = (): void => {
    updateReKycModalDate()
    updateIsReKycModalOpen(false)
  }
  const gracePeriod = reKycStatus === RE_KYC_STATUS.GRACE
  const reKycExpired = reKycStatus === RE_KYC_STATUS.EXPIRED
  const styles = makeStyles(gracePeriod)
  const onUpdate = (): void => {
    trackEventCleverTap(TRACK_EVENTS.KYC_REKYC_UPDATE_CLICKED, store?.AuthStore, {
      source: currentRouteName
    })
    navigation.navigate('DrawerKycWrapper')
    onModalHide()
  }
  const getHeaderText = (status: string): string => {
    switch (status) {
      case RE_KYC_STATUS.GRACE:
        return 'KYC Expiring Soon'
      case RE_KYC_STATUS.CRITICAL:
        return 'KYC About to Expire'
      case RE_KYC_STATUS.URGENT:
        return 'Urgent: Update KYC Now'
      case RE_KYC_STATUS.EXPIRED:
        return 'KYC Expired'
    }
    return ''
  }
  return (
    <SwipeModal
      tag={'ReKycModal'}
      isVisible={isReKycModalOpen}
      onBackdropPress={onModalHide}
      slideDirection={'bottom'}
      animationOffset={-500}
      showHeader={false}
      onModalClosing={onModalHide}
      containerStyle={styles.InfoModalContainer}
      enableSwipe={true}
    >
      <CustomView style={styles.MainContainer}>
        <CustomView style={styles.HeaderContainer}>
          <CustomImage source={getImage(gracePeriod ? 'image_orange_warning' : 'image_red_warning')} style={styles.icon} />
          <CustomView style={styles.HeaderTextContainer}>
            <CustomText style={styles.HeaderText}>{getHeaderText(reKycStatus)}</CustomText>
            {!reKycExpired && (
              <CustomView style={styles.TimerContainer}>
                <ReKycTimer expiryDate={reKycDate} textStyle={styles.Time} clockStyle={styles.Clock} />
                <CustomText style={styles.Time}>{' left'}</CustomText>
              </CustomView>
            )}
          </CustomView>
        </CustomView>
        <CustomText style={[styles.SubHeading, styles.Name]}>{`Hi ${firstName},`}</CustomText>
        <CustomText style={styles.Info}>
          {'Update your KYC to ensure unrestricted withdrawals and no limits on deposits.'}
        </CustomText>
        <CustomView style={styles.PointsContainer}>
          <CustomText style={styles.SubHeading}>{'Why Update Your KYC?'}</CustomText>
          <CustomText style={styles.Info}>
            {`As per regulations, your KYC needs to be updated every ${kycConfig.reKycTimePeriodInYears} years to maintain account security and compliance.`}
          </CustomText>
        </CustomView>
        <CustomButton title={'Update KYC'} containerStyle={styles.ButtonContainer} titleStyle={styles.ButtonText} onPress={onUpdate} />
      </CustomView>
    </SwipeModal>
  )
})
