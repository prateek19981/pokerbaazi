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
import { BonusReleaseDocType, KycScreenComponentKey } from '../../screens/drawer-kyc-stepwise/kyc-constants'

export const BonusModal: FunctionComponent = observer(() => {

  const navigation = useNavigation()
  const store = useStores()

  const { showBonusModal, neverShowBonusModal, signUpBonusAmount, showRedeemBonusModal, releaseDocument } = store.CashierStore
  const bonusReleaseDocType = (releaseDocument || 'KYC').toUpperCase()
  const closeBannerModal = useRef(() => {
    if (store.CashierStore.showRedeemBonusModal) {
      store.CashierStore.setRedeemBonusModal(false, store.CashierStore.releaseDocument)
    } else {
      store.CashierStore.setShowBonusModal(false, store.CashierStore.releaseDocument)
    }
    trackCustomEventHansel(TRACK_EVENTS.HOME_BANNER_CLOSE, { userId: store.AuthStore.userId, username: store.AuthStore.userNickname })
  }).current

  const onButtonPress = useRef(() => {
    const releaseDocument = store.CashierStore.releaseDocument
    const aadharDigilockerUrl = store.CashierStore.aadharDigilockerUrl
    closeBannerModal()
    navigation.navigate('DrawerKycWrapper', { releaseDocument, aadharDigilockerUrl })
    trackCustomEventHansel(TRACK_EVENTS.KYC_BANNER_PRESS, { userId: store.AuthStore.userId, username: store.AuthStore.userNickname })
  }).current

  return (
    <SwipeModal
      onBackdropPress={closeBannerModal}
      onModalHide={closeBannerModal}
      showHeader={false}
      animationOffset={-350}
      containerStyle={styles.Modal}
      isVisible={showBonusModal || showRedeemBonusModal}
    >
      <View style={styles.Container}>
        <View style={styles.DragButton}/>
        <View style={styles.ContentContainer}>
          <CustomImage source={images['image_bonus_kyc']} style={styles.KycImage}/>
          <View style={styles.DetailsContainer}>

            <Text style={styles.HeaderText}>{translate('bonusModal.verifyPanTitle').replace('__DOC__', bonusReleaseDocType)}
              <CustomImage source={images['image_bonus_cash']} style={styles.InlineImage}/>
              {translate('bonusModal.bonus').replace('__BONUS__', signUpBonusAmount)}
            </Text>

            <Text style={styles.DescriptionText}>
              <Text style={styles.DescriptionTextBold}>{translate('bonusModal.cashBonus').replace('__BONUS__', signUpBonusAmount)}</Text>
              {translate('bonusModal.willBeCredited').replace('__DOC__', bonusReleaseDocType)}
            </Text>

            {!showRedeemBonusModal && (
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
