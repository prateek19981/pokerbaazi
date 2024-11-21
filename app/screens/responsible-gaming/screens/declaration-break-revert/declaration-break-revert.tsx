import { getImage } from '@assets'

import { CardView, CustomButton, CustomImage, CustomText, CustomTouchableOpacity, CustomView, ScreenHeader } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { translate } from '@translate'
import React, { useState } from 'react'
import { ScrollView } from 'react-native'
import PokerBreakConfirmModal from '../../components/poker-break-confirm-modal/poker-break-confirm-modal'

import { makeStyles } from './declaration-break-revert.styles.ts'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'

export const DeclarationBreakRevert: React.FunctionComponent = () => {
  const { colors } = useTheme()

  const styles = makeStyles(colors)

  const store = useStores()
  const { userNickname } = store.AuthStore
  const { personalInformation } = store.UserStore
  const { firstName, lastName } = personalInformation
  const [showConfirmModal, setShowConfirmModal] = useState(0)

  const [acceptedTerms, setAcceptedTerms] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const showIncreaseLimitConfirmPopup = async (): Promise<void> => {
    try {
      setIsLoading(true)
      trackEventCleverTap(TRACK_EVENTS.RG_OTP_INITIATED, store.AuthStore, { source: 'rg-deposit-limits' })
      const sentTo = personalInformation.email ? 'both' : 'mobile'
      const payload = { send_for: 'responsible-gaming', send_to: sentTo }
      const status = await store.OtpStore.requestOtp('ResponsibleGaming', payload)
      status && setShowConfirmModal(1)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <CustomView style={styles.Container}>
      <ScreenHeader title={'Declaration Form'} />
      <ScrollView style={styles.ScrollView}>
        <CustomView style={styles.DeclarationIconContainer}>
          <CustomImage style={styles.DeclarationIcon} source={getImage('declaration_icon')} />
        </CustomView>

        <CustomText style={styles.DeclarationText}>
          I, <CustomText style={styles.UserText}>{firstName ? firstName + ' ' + lastName : userNickname}</CustomText>, hereby acknowledge
          that:
        </CustomText>
        <CustomView style={styles.TermsContainer}>
          <CustomText style={styles.TermsText}>{translate('responsibleGaming.responsibleGamingDeclaration.revertPokerBreak')}</CustomText>
          <CustomText style={styles.TermsTitle}>Terms and conditions</CustomText>
          <CustomText style={styles.TermsText}>{translate('responsibleGaming.responsibleGamingDeclaration.depositLimit')}</CustomText>
          <CustomView style={styles.CheckBoxContainer}>
            <CustomTouchableOpacity onPress={() => setAcceptedTerms((prev) => !prev)}>
              <CustomImage style={styles.CheckBox} source={getImage(acceptedTerms ? 'check_box_selected' : 'check_box')} />
            </CustomTouchableOpacity>
            <CustomText style={styles.AcceptText}>
              I, <CustomText style={styles.BoldText}>{firstName ? firstName + ' ' + lastName : userNickname}</CustomText>, have read and agreed to terms and conditions.
            </CustomText>
          </CustomView>
        </CustomView>
      </ScrollView>
      <CardView style={styles.FooterContainer}>
        <CustomButton
          title="Confirm via OTP"
          type="solid"
          disabled={!acceptedTerms}
          style={[styles.ButtonContainer, !acceptedTerms && styles.DisableButton]}
          titleStyle={styles.ButtonText}
          isLoading={isLoading}
          loaderColor={colors.palette.white}
          onPress={showIncreaseLimitConfirmPopup}
        />
        <CustomText style={styles.FooterText}>Please read terms and conditions to activate this button.</CustomText>
      </CardView>
      <PokerBreakConfirmModal setShowConfirmModal={setShowConfirmModal} showConfirmModal={showConfirmModal} isOpenFromRevert />
    </CustomView>
  )
}
