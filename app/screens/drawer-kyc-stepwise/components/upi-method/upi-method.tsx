import React, { useEffect, useState } from 'react'
import { Keyboard } from 'react-native'
import { observer } from 'mobx-react-lite'

import {
  CardView,
  CheckBox,
  CustomButton,
  CustomImage,
  CustomText,
  CustomTextInput,
  CustomTouchableOpacity,
  CustomView,
  Icon,
} from '@components'
import { Device, getAppInstanceId } from '@utils'
import { useTheme } from '@theme'
import { useStores } from '@models'

import { makeStyles } from './upi-method.styles'
import Collapsible from 'react-native-collapsible'

import EditIcon from '../../assets/edit-icon.svg'
import { KycDocStatus, KycPaymentMethods, KycScreenComponentKey, KycStatus, SNACKBAR_STATUS } from '@constants'

interface KycHeaderProps {
  isSelectedKycType?: boolean
  releaseDocument?: string
  isEditable?: boolean
  selected: string
  onCollapse?: (value) => void
}

function validateUPI(upi) {
  // UPI format: alphanumeric characters, dots, and @ symbol allowed
  // const upiRegex = /[a-zA-Z0-9.\-_]{2,256}@[a-zA-Z]{2,64}/
  const upiRegex = /^[a-zA-Z0-9._-]{2,80}@[a-zA-Z._]{2,20}$/

  // Length should be between 5 and 50 characters
  // if (upi.length < 5 || upi.length > 50) {
  //   return false
  // }

  // Check against the regex pattern
  if (!upi.match(upiRegex)) {
    return false
  }

  return true
}

const screenId = 'KycBankAccount'

export const UpiMethod: React.FunctionComponent<KycHeaderProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const [upiValue, setUpiValue] = useState('')
  const [associatedUpi, setAssociatedUpi] = useState('')
  const [isDefault, setDefault] = useState(false)
  const [upiError, setUpiError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [fetchingUpi, setFetchingUpi] = useState(false)

  const store = useStores()
  const { releaseDocument = '', isEditable = false, selected, onCollapse } = props || {}
  const { kycInfo, account } = store.UserStore
  const { documentStatus, upiStatus, upi, defaultMethod } = kycInfo[KycScreenComponentKey.BANK]

  const [isCollapsed, setCollapse] = useState(upiStatus === KycDocStatus.SUCCESS || documentStatus === KycDocStatus.SUCCESS)

  useEffect(() => {
    if (selected === KycPaymentMethods.BANK) {
      setCollapse(true)
      // setUpiValue('')
    }
  }, [selected])

  useEffect(() => {
    setDefault(defaultMethod === KycPaymentMethods.UPI)
  }, [])

  useEffect(() => {
    if (!isCollapsed) {
      if (upiStatus === KycDocStatus.SUCCESS) {
        setUpiValue(upi)
        setUpiError('')
      }
    }
  }, [upiStatus, upi, isCollapsed])

  useEffect(() => {
    (async () => {
      setFetchingUpi(true)
      const data = await store.UserStore.getUpiId()
      if (data?.upi) {
        setAssociatedUpi(data.upi)
      }
      setFetchingUpi(false)
    })()
  }, [])

  const disableSubmit = () => {
    // Can be removed in case it is going to be editable always
    // if (isEditable) {
    //   return !upi || !!upiError || isLoading
    // }
    return !upiValue || !!upiError || isLoading
  }

  const onTextChange = (text) => {
    const upi = text?.replace(/\s/g, '')
    if (!validateUPI(upi)) {
      setUpiError('Enter correct UPI')
    } else {
      setUpiError('')
    }
    setUpiValue(upi)
  }

  const onEditSubmit = async () => {
    Keyboard.dismiss()
    const payload = {
      doc_type: 'upi',
      upi: upiValue.toLowerCase(),
      set_default: isDefault,
      app_instance_id: await getAppInstanceId(),
      app_type: Device.appType,
    }
    setIsLoading(true)
    // trackEventCleverTap(TRACK_EVENTS.KYC_BANK_DETAILS_SUBMITTED, store.AuthStore, {
    //   status: documentStatus,
    // })
    const kycResponse = await store.UserStore.verifyUpi(screenId, payload)
    if (kycResponse) {
      setCollapse(true)
      onCollapse('')
      setUpiError('')
      // setUpiValue('')
      await store.UserStore.getKycRemainingSteps()
    }
    setIsLoading(false)
  }

  const Successheader = () => {
    return (
      <CustomView style={styles.SuccessContainer}>
        <CustomView>
          <CustomText style={styles.Title}>UPI ID Verified</CustomText>
          <CustomText style={styles.UpiText}>
            {upi} <CustomImage height={20} width={20} source={require('../../assets/verified.webp')} />
          </CustomText>
        </CustomView>
        <CustomTouchableOpacity
          onPress={() => {
            setCollapse(!isCollapsed)
            onCollapse(KycPaymentMethods.UPI)
          }}
          style={styles.RowDirection}
          hitSlop={{ bottom: 10, top: 10, left: 10, right: 10 }}
        >
          <CustomText style={styles.EditText}>Edit </CustomText>
          <EditIcon />
        </CustomTouchableOpacity>
      </CustomView>
    )
  }

  const Normalheader = () => {
    return (
      <CustomView style={styles.RowDirection}>
        <CustomText style={styles.Title}>Verify UPI ID</CustomText>
        <CustomTouchableOpacity
        onPress={() => {
          setCollapse(!isCollapsed)
          onCollapse(isCollapsed ? KycPaymentMethods.UPI : '')
        }} hitSlop={{ bottom: 10, top: 10, left: 10, right: 10 }}>
        <Icon
            name={!isCollapsed ? 'table-arrow-up' : 'table-arrow-down'}
            color={isDark ? colors.palette.white : colors.palette.black}
          />
          </CustomTouchableOpacity>
      </CustomView>
    )
  }

  return (
    <CardView style={styles.Container}>
      {KycDocStatus.SUCCESS === upiStatus && !isEditable && isCollapsed ? <Successheader /> : <Normalheader />}
      <Collapsible collapsed={isCollapsed}>
        <CustomTextInput placeholderTextColor={isDark ? colors.palette.white : colors.palette.black212} editable={!isLoading} placeholder={'Enter UPI ID'} style={styles.UpiInput} value={upiValue} onChangeText={onTextChange} />

        {upiError && (
          <CustomText style={styles.ErrorTextStyle}>{upiError}</CustomText>
        )}
        {associatedUpi && (
          <CustomTouchableOpacity onPress={() => onTextChange(associatedUpi)} style={styles.UPISuggestionView}>
            <CustomText style={styles.UpiText}>{associatedUpi}</CustomText>
          </CustomTouchableOpacity>
        )}
        {fetchingUpi && <CustomText style={styles.FetchingUpi}>Fetching UPI Details...</CustomText>}

        <CustomView style={styles.CheckBoxContainer}>
          <CheckBox
            checkedIcon={<Icon name={'checkbox-checked'} size={20} color={colors.palette.green22} />}
            uncheckedIcon={<Icon name={'checkbox-unchecked'} size={20} color={isDark ? colors.palette.whiteEA : colors.palette.grey909} />}
            containerStyle={styles.Checkbox}
            checked={isDefault}
            onPress={() => {
              setDefault(!isDefault)
            }}
          />
          <CustomText style={styles.CheckboxText}>Save this as default withdrawal account</CustomText>
        </CustomView>

        <CustomButton
          title="Verify"
          isLoading={isLoading}
          disabled={disableSubmit()}
          onPress={onEditSubmit}
          style={styles.VerifyContainer}
          titleStyle={styles.VerifyText}
          disabledContainerStyle={styles.VerifyButtonDisabledContainer}
          disabledTitleStyle={styles.SubmitTextDisabled}
        ></CustomButton>
      </Collapsible>
    </CardView>
  )
})
