import { getImage } from '@assets'
import { formatNumber } from '@baazi-games/js-common-utils'

import { CardView, CustomButton, CustomImage, CustomText, CustomTouchableOpacity, CustomView, ScreenHeader } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { translate } from '@translate'
import React, { useState } from 'react'
import { ScrollView } from 'react-native'
import DepositLimitConfirmModal from '../../components/deposit-limit-confirm-modal/deposit-limit-confirm-modal.tsx'
import LimitChangeCard from '../../components/limit-change-card/limit-change-card.tsx'

import { makeStyles } from './declaration-form.styles.ts'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'

export const DeclarationFormNew: React.FunctionComponent = () => {
  const { colors } = useTheme()

  const styles = makeStyles(colors)

  const store = useStores()
  const { userNickname } = store.AuthStore
  const { personalInformation } = store.UserStore
  const { firstName, lastName } = personalInformation
  const { DepositLimitStore } = store.ResponsibleGamingStore
  const { inputAmount, limitPerDay } = DepositLimitStore

  const oldLimit = `₹${formatNumber(Number(limitPerDay.depositLimitAmount))}`
  const newLimit = `₹${formatNumber(inputAmount)}`

  const [acceptedTerms, setAcceptedTerms] = useState(false)
  const [showConfirmModal, setShowConfirmModal] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const showIncreaseLimitConfirmPopup = async (): Promise<void> => {
    try {
      setIsLoading(true)
      trackEventCleverTap(TRACK_EVENTS.RG_OTP_INITIATED, store.AuthStore, { source: 'rg-deposit-limits' })
      const sentTo = personalInformation.email ? 'both' : 'mobile'
      const payload = { send_for: 'responsible-gaming', send_to: sentTo }
      const status = await store.OtpStore.requestOtp('ResponsibleGaming', payload)
      status && setShowConfirmModal(true)
    } finally {
      setIsLoading(false)
    }
  }

  const userFullName = firstName ? (firstName || '') + ' ' + (lastName || '') : ''
  return (
    <CustomView style={styles.Container}>
      <ScreenHeader title={'Declaration Form'} />
      <ScrollView style={styles.ScrollView}>
        <CustomView style={styles.DeclarationIconContainer}>
          <CustomImage style={styles.DeclarationIcon} source={getImage('declaration_icon')} />
        </CustomView>

        <CustomText style={styles.DeclarationText}>
          I <CustomText style={styles.UserText}>{userFullName}</CustomText> known via username
          <CustomText style={styles.UserText}> {userNickname}</CustomText> here by declare that I am increasing below limit(s)
        </CustomText>

        <LimitChangeCard title={'Daily Deposit Limit'} oldLimit={oldLimit} newLimit={newLimit} />
        <CustomView style={styles.TermsContainer}>
          <CustomText style={styles.TermsTitle}>Terms and conditions</CustomText>
          <CustomText style={styles.TermsText}>{translate('responsibleGaming.responsibleGamingDeclaration.depositLimit')}</CustomText>
          <CustomView style={styles.CheckBoxContainer}>
            <CustomTouchableOpacity onPress={() => setAcceptedTerms((prev) => !prev)}>
              <CustomImage style={styles.CheckBox} source={getImage(acceptedTerms ? 'check_box_selected' : 'check_box')} />
            </CustomTouchableOpacity>
            <CustomText style={styles.AcceptText}>
              I <CustomText style={styles.BoldText}>{userFullName}</CustomText>, have read and agreed to terms and conditions.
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
      <DepositLimitConfirmModal showConfirmModal={showConfirmModal} setShowConfirmModal={setShowConfirmModal} />
    </CustomView>
  )
}
