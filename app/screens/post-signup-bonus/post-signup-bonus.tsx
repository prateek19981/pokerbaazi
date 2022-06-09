import React, { useState } from 'react'
import { View, Text, KeyboardAvoidingView, Platform } from 'react-native'
import { BetterInput, Button, CardView, CustomImage, ScreenHeader } from '@components'
import { colors } from '@theme'
import {
  images,
  trackCustomEvent,
  TRACK_EVENTS,
  TIME_HANDS,
  DATE_FORMAT, getDeviceFingerprintId, Device,
  getDateDifferenceWithInputFormat,
  trackEventCleverTap
} from '@utils'
import { styles } from './post-signup-bonus.styles'
import { useStores } from '@models'
import { BonusTimer } from '../cashier-main/components/bonus-timer/bonus-timer'
import { DIALOG_STATE } from '@constants'
import { translate } from '@translate'

interface Props {
  navigation: any
}

const screenId = "PostSignupBonus"

export const PostSignupBonus = (props: Props) => {
  const { navigation } = props
  const [bonusCode, setBonusCode] = useState<string>('')
  const [errorMsgBonusCode, setErrorMsgBonusCode] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const store = useStores()
  const { postSignupBonusCode } = store.UserStore
  const { bonusExpiry = '', isBonusApplicable = false } = postSignupBonusCode

  const handleBonusCodeChanges = (text) => {
    setBonusCode(text)
    if (errorMsgBonusCode) {
      setErrorMsgBonusCode('')
    }
  }

  const handleBonusCodeToaster = () => {
    store.ToasterStore.showDialog({
      status: DIALOG_STATE.BONUS_CODE_APPLIED,
      message: translate('accountApi.postSignupBonusSuccessHeader'),
      note: translate("accountApi.postSignupBonusSuccessMsg"),
      buttons: [
        {
          actionText: 'OKAY',
          action: () => {  },
        },
      ]
    }, {
      translate: false
    })
  }

  const onSubmit = async() => {
    setIsLoading(true)
    trackCustomEvent(TRACK_EVENTS.INVITE_CODE_ENTERED_CASHIER, store.AuthStore, {
      invite_code: bonusCode || ''
    })
    const payload = {
      app_type: Device.appType,
      fingerprint_id: getDeviceFingerprintId() || '',
      campaign_code: bonusCode
    }
    const apiResp = await store.UserStore.redeemPostSignupBonusCode(payload)
    if (apiResp && apiResp?.error) {
      trackCustomEvent(TRACK_EVENTS.INVITE_CODE_INVALID_CASHIER, store.AuthStore, {
        invite_code: bonusCode || ''
      })
      trackEventCleverTap(TRACK_EVENTS.INVITE_CODE_INVALID_CASHIER, store.AuthStore, {
        invite_code: bonusCode || ''
      })
      setIsLoading(false)
      setErrorMsgBonusCode(apiResp?.error)
    } else {
      trackCustomEvent(TRACK_EVENTS.INVITE_CODE_APPLIED_CASHIER, store.AuthStore, {
        invite_code: bonusCode || ''
      })
      navigation.goBack(null)
      store.UserStore.getProfileDetails(screenId, ['post_signup_bonus_code'])
      if (!apiResp?.data?.message) {
        handleBonusCodeToaster()
      }
      setIsLoading(false)
    }
  }

  const timer = bonusExpiry && isBonusApplicable ? getDateDifferenceWithInputFormat(bonusExpiry, null, TIME_HANDS.SECONDS, DATE_FORMAT.YYYY_MM_DD_HH_mm_ss) : 0

  return (
    <View style={{
      flex: 1
    }}>
      <ScreenHeader
        title={'Referral/Sign Up Bonus'}
      />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : null} style={{ flex: 1 }}>
        <CardView style={styles.CardView}>
          <View style={styles.InputContainer}>
            <BetterInput
              placeholderInsideTextInput={'Enter Referral/Sign Up Code '}
              keyboardType={'default'}
              value={bonusCode}
              returnKeyType={'next'}
              descriptiveText="Please enter your sign up or referral code"
              isError={errorMsgBonusCode}
              errorText={errorMsgBonusCode}
              onChangeText={handleBonusCodeChanges}
              onSubmitEditing={() => {}}
              autoFocus={true}
              editable={true}
            />
          </View>
          <View style={styles.NoteContainer}>
            <Text style={{
              fontSize: 12,
              color: colors.palette.gre7A7
            }}>
              Note: Code can be applied before <BonusTimer timer={timer} />
            </Text>
          </View>
        </CardView>
        <View style={{
          alignItems: 'center',
          marginTop: 54
        }}>
          <CustomImage source={images['bonus_image']} style={{
            height: 291,
            width: 344
          }} />
        </View>
        <View style={styles.SubmitButton}>
          <Button
            title="APPLY"
            type="solid"
            raised={true}
            disabled={!bonusCode || !!errorMsgBonusCode}
            buttonStyle={styles.NextButtonContainer}
            disabledStyle={styles.NextButtonContainerDisabled}
            titleStyle={styles.NextText}
            disabledTitleStyle={styles.DisabledTitleStyle}
            onPress={onSubmit}
            loading={isLoading}
          />
        </View>
      </KeyboardAvoidingView>
    </View>
  )
}
