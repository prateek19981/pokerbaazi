import React, { FunctionComponent, useRef } from 'react'
import { Text, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { images, TRACK_EVENTS, trackCustomEventHansel } from '@utils'
import { useStores } from '@models'

import { CustomImage } from '../custom-image'
import { SwipeModal } from '../swipe-modal'
import { Button, CheckBox } from '../rn-elements'

import { styles } from './bonus-modal.styles'
import { translate } from '@translate'
import { BonusType, DIALOG_STATE, SnackbarStatus } from '@constants'

export const BonusModal: FunctionComponent = observer(() => {

  const navigation = useNavigation()
  const store = useStores()

  const { showBonusModal, neverShowBonusModal, bonusModalData } = store.CashierStore
  const { releaseDocument, bonusAmount, bonusType } = bonusModalData || {}
  const bonusReleaseDocType = (releaseDocument || 'KYC').toUpperCase()
  const closeBannerModal = useRef(() => {
    store.CashierStore.setShowBonusModal(false)
    trackCustomEventHansel(TRACK_EVENTS.HOME_BANNER_CLOSE, { userId: store.AuthStore.userId, username: store.AuthStore.userNickname })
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
    const { releaseDocument, aadharDigilockerUrl, releaseMessage, bonusType, digiLockerUrlError } = store.CashierStore.bonusModalData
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
    trackCustomEventHansel(TRACK_EVENTS.KYC_BANNER_PRESS, { userId: store.AuthStore.userId, username: store.AuthStore.userNickname })
  }).current

  return (
    <SwipeModal
      onBackdropPress={closeBannerModal}
      onModalHide={closeBannerModal}
      showHeader={false}
      animationOffset={-350}
      containerStyle={styles.Modal}
      isVisible={showBonusModal}
    >
      <View style={styles.Container}>
        <View style={styles.DragButton}/>
        <View style={styles.ContentContainer}>
          <CustomImage source={images['image_bonus_kyc']} style={styles.KycImage}/>
          <View style={styles.DetailsContainer}>

            <Text style={styles.HeaderText}>{translate('bonusModal.verifyPanTitle').replace('__DOC__', bonusReleaseDocType)}
              <CustomImage source={images['image_bonus_cash']} style={styles.InlineImage}/>
              {translate('bonusModal.bonus').replace('__BONUS__', bonusAmount)}
            </Text>

            <Text style={styles.DescriptionText}>
              <Text style={styles.DescriptionTextBold}>{translate('bonusModal.cashBonus').replace('__BONUS__', bonusAmount)}</Text>
              {translate('bonusModal.willBeCredited').replace('__DOC__', bonusReleaseDocType)}
            </Text>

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
            <Text style={styles.NoteBold}>{translate('bonusModal.note')}:</Text>
            <Text numberOfLines={1} style={styles.Note}>{translate('bonusModal.disclaimer')}</Text>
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
