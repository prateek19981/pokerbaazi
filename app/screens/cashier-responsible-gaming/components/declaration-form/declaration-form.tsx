import React, { useMemo, useRef, useState } from 'react'
import { ScrollView, View } from 'react-native'
import { useNavigation, useRoute } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CardView, CustomTouchableOpacity, ScreenHeader, LoadProgress, CustomText } from '@components'
import { addCommasToNumber } from '@utils'
import { useTheme } from '@theme'
import { useStores } from '@models'
import { translate } from '@translate'
import { DEPOSIT_LIMIT_DEFAULT_EDIT_STATE, DIALOG_STATE, SnackbarStatus } from '@constants'

import { ERROR_CODES } from '../../../../services/account-api/network/api-error-code'
import { PopUpForDepositLimitChanges } from '../deposit-limit-changes-pop-up'

import { makeStyles } from './declaration-form.styles'

export interface DeclarationFormProps {}

interface RouteParams {
  params:{
    depositLimitFields:any
  }
}

export const DeclarationForm: React.FunctionComponent<DeclarationFormProps> = observer(() => {
  const { colors, isDark } = useTheme()
  const navigation = useNavigation()

  const route = useRoute() as RouteParams
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const { userNickname } = store.AuthStore
  const { personalInformation } = store.UserStore
  const { firstName, lastName } = personalInformation
  const containerRef = useRef(null)

  const [loading, setLoading] = useState(false)
  const [acceptedTerms, setAcceptedTerms] = useState(false)

  const updatedLimits = useMemo(() => {
    const limits = {}
    route.params.depositLimitFields.forEach((item) => {
      if (item.title === 'Limit/Day') {
        item.fields.forEach((type) => { limits[type.header + '/day'] = `${type.amount ? '₹' : ''} ${addCommasToNumber(type.value)}` })
      } else if (item.title === 'Limit/Week') {
        item.fields.forEach((type) => { limits[type.header + '/week'] = `${type.amount ? '₹' : ''} ${addCommasToNumber(type.value)}` })
      } else if (item.title === 'Limit/Month') {
        item.fields.forEach((type) => { limits[type.header + '/month'] = `${type.amount ? '₹' : ''} ${addCommasToNumber(type.value)}` })
      } else if (item.title === 'Limit/Transaction') {
        item.fields.forEach((type) => { limits[type.header] = `${type.amount ? '₹' : ''} ${addCommasToNumber(type.value)}` })
      }
    })
    return limits
  }, [])

  const closeDeclarationForm = () => {
    navigation.goBack()
    store.ResponsibleGamingStore.DepositLimitStore.setEditable(DEPOSIT_LIMIT_DEFAULT_EDIT_STATE)
    store.ResponsibleGamingStore.DepositLimitStore.getDepositLimitData()
  }

  const updateDepositLimit = async () => {
    setLoading(true)
    const { isSuccess, error } = await store.ResponsibleGamingStore.DepositLimitStore.updateDepositLimit()
    if (isSuccess) {
      store.ToasterStore.showDialog({
        id: 'DeclarationForm',
        status: DIALOG_STATE.REQUESTED,
        header: 'responsibleGaming.depositLimitChangeRequestedHeader',
        message: 'responsibleGaming.depositLimitChangeRequestedMessage',
        note: null,
        backdropPressDisabled: true,
        buttons: [{
          actionText: 'OKAY',
          action: closeDeclarationForm,
        }]
      })
    } else {
      if ([ERROR_CODES.POKER_DEPOSIT_LIMIT_REQUEST_PENDING, ERROR_CODES.POKER_DEPOSIT_LIMIT_COOLDOWN].includes(error.code)) {
        store.ToasterStore.showDialog({
          status: DIALOG_STATE.FAILURE,
          header: 'accountApi.coolDownPeriodHeader',
          message: 'accountApi.pendingRequestToIncreaseDepositLimit',
          backdropPressDisabled: true,
          buttons: [{
            actionText: 'OKAY',
            action: closeDeclarationForm,
          }]
        })
      } else {
        store.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: 'emptyStateMessages.somethingWentWrong' })
      }
    }
    setLoading(false)
  }

  const showIncreaseLimitConfirmPopup = () => {
    store.ToasterStore.showDialogWithView({
      status: DIALOG_STATE.REQUESTED,
      header: 'responsibleGaming.confirmLimitChangesHeader',
      buttons: [
        {
          actionText: 'CANCEL',
          style: { button: styles.CancelButton, text: styles.CancelText },
        },
        {
          actionText: 'AGREE',
          action: updateDepositLimit,
        },
      ],
      renderCustomView: () => <PopUpForDepositLimitChanges/>,
    })
  }

  const updatedLimitsKeys = Object.keys(updatedLimits)

  return (
    <>
      <ScreenHeader title={'Declaration Form'} />
        <ScrollView style={styles.ScrollView}>
          <View style={styles.SubContainer} ref={containerRef} collapsable={false}>
            <CustomText style={styles.DeclarationText}>
              I <CustomText style={styles.UserText}>{firstName + ' ' + lastName}</CustomText> known via username
              <CustomText style={styles.UserText}> {userNickname}</CustomText> here by declare that I am increasing below limit(s) to
            </CustomText>
            <View style={styles.DataList}>
              {
                updatedLimitsKeys.map((key, index) => (
                  <View key={key} style={index === updatedLimitsKeys.length - 1 ? styles.DataContainerNoBorder : styles.DataContainer}>
                    <CustomText style={styles.DataKey}>{key}</CustomText>
                    <CustomText style={styles.DataText}>{updatedLimits[key]}</CustomText>
                  </View>
                ))
              }
            </View>
            <View style={styles.TermsContainer}>
              <CustomText style={styles.TermsTitle}>Terms and conditions</CustomText>
              <CustomText style={styles.TermsText}>
                {translate(`responsibleGaming.responsibleGamingDeclaration.depositLimit`)}
              </CustomText>
              <View style={styles.CheckBoxContainer}>
                <CustomTouchableOpacity onPress={() => setAcceptedTerms((prev) => !prev)} style={styles.CheckBox}>
                  {acceptedTerms ? <View style={styles.Check} /> : null}
                </CustomTouchableOpacity>
                <CustomText style={styles.AcceptText}>
                  I <CustomText style={styles.BoldText}>{firstName + ' ' + lastName}</CustomText>, have read and agreed to terms and conditions.
                </CustomText>
              </View>
            </View>
          </View>
        </ScrollView>
        <CardView style={styles.FooterContainer}>
          <CustomTouchableOpacity
            disabled={!acceptedTerms}
            onPress={showIncreaseLimitConfirmPopup}
            style={[styles.ButtonContainer, !acceptedTerms && styles.DisableButton]}
          >
            <CustomText style={styles.ButtonText}>CONFIRM</CustomText>
          </CustomTouchableOpacity>
          <CustomText style={styles.FooterText}>Please read terms and conditions to activate this button.</CustomText>
        </CardView>
      { loading ? (<LoadProgress visible={true} containerStyle={styles.LoaderContainer}/>) : null }
    </>
  )
})
