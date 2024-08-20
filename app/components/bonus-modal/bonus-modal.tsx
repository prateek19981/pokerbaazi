import { getImage } from '@assets'
import React, { FunctionComponent, useRef } from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { useStores } from '@models'
import { translate } from '@translate'
import { BonusType, DIALOG_STATE, SnackbarStatus } from '@constants'

import { CustomImage, CustomText } from '../custom-native-components'
import { SwipeModal } from '@baazi-games/rn-components-swipe-modal'
import { Button, CheckBox } from '../rn-elements'

import { styles } from './bonus-modal.styles'

export const BonusModal: FunctionComponent = observer(() => {

  const navigation = useNavigation()
  const store = useStores()

  const { showBonusModal, neverShowBonusModal, bonusModalData } = store.CashierStore
  const { bonusAmount, bonusType } = bonusModalData || {}
  const releaseDocument = 'KYC'
  const bonusReleaseDocType = (releaseDocument || 'KYC').toUpperCase()

  const closeBannerModal = useRef(() => {
    store.CashierStore.setShowBonusModal(false)
  }).current

  const getBonusText = useRef((bonusType) => {
    switch (bonusType) {
      case BonusType.FTD:
        return { header: 'accountApi.ftdHeader', message: 'accountApi.ftdMessage' }
      case BonusType.SIGN_UP:
        return { header: 'accountApi.signupHeader', message: 'accountApi.signupMessage' }
      case BonusType.VOUCHER:
        return { header: 'accountApi.voucherHeader', message: 'accountApi.voucherMessage' }
      default: return { header: '', message: '' }
    }
  }).current

  const onButtonPress = useRef(() => {
    const { aadharDigilockerUrl, releaseMessage, bonusType, digiLockerUrlError } = store.CashierStore.bonusModalData
    const releaseDocument = 'KYC'
    closeBannerModal()
    if (digiLockerUrlError) {
      store.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: 'accountApi.digiLockerUrlError' })
    } else if (releaseMessage) {
      const { header } = getBonusText(bonusType)
      if (header) {
        store.ToasterStore.showDialog({
          status: DIALOG_STATE.REQUESTED,
          header: translate(header),
          message: releaseMessage,
          note: null,
          buttons: []
        }, {
          translate: false
        })
      }
    } else {
      navigation.navigate('DrawerKycWrapper', { releaseDocument, aadharDigilockerUrl })
    }
  }).current

  if (!showBonusModal) return null

  return (
    <SwipeModal
      onBackdropPress={closeBannerModal}
      onModalHide={closeBannerModal}
      showHeader={false}
      animationOffset={-350}
      containerStyle={styles.Modal}
      isVisible={true}
      tag={'BonusModal'}
    >
      <View style={styles.Container}>
        <View style={styles.DragButton}/>
        <View style={styles.ContentContainer}>
          <CustomImage source={getImage('image_bonus_kyc')} style={styles.KycImage}/>
          <View style={styles.DetailsContainer}>

            <CustomText style={styles.HeaderText}>{translate('bonusModal.verifyPanTitle').replace('__DOC__', bonusReleaseDocType)}
              <CustomImage source={getImage('image_bonus_cash')} style={styles.InlineImage}/>
              {translate('bonusModal.bonus').replace('__BONUS__', bonusAmount)}
            </CustomText>

            <CustomText style={styles.DescriptionText}>
              <CustomText style={styles.DescriptionTextBold}>{translate('bonusModal.cashBonus').replace('__BONUS__', bonusAmount)}</CustomText>
              {translate('bonusModal.willBeCredited').replace('__DOC__', bonusReleaseDocType)}
            </CustomText>

            {(bonusType === BonusType.SIGN_UP) && (
              <CheckBox
                checked={neverShowBonusModal}
                title={translate('bonusModal.neverShow')}
                textStyle={styles.CheckBoxText}
                containerStyle={styles.CheckBoxContainer}
                onPress={store.CashierStore.toggleNeverShowBonusModal}
              />
            )}

          </View>
        </View>
        <View style={styles.DisclaimerContainer}>
          <View style={styles.NoteContainer}>
            <CustomText style={styles.NoteBold}>{translate('bonusModal.note')}:</CustomText>
            <CustomText numberOfLines={1} style={styles.Note}>{translate('bonusModal.disclaimer')}</CustomText>
          </View>
        </View>
        <Button
          title={translate('bonusModal.verifyPan').replace('__DOC__', bonusReleaseDocType)}
          type="solid"
          raised={true}
          containerStyle={styles.VerifyButtonContainer}
          buttonStyle={styles.VerifyButton}
          titleStyle={styles.VerifyButtonText}
          onPress={onButtonPress}
        />
      </View>
    </SwipeModal>
  )
})
