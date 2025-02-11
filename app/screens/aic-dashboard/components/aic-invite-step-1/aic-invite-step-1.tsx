import { getImage } from '@assets'
import { BetterInput, CustomButton, CustomImage, CustomText, CustomView } from '@components'
import { StoreRef, useStores } from '@models'
import { useTheme } from '@theme'
import { observer } from 'mobx-react-lite'
import React, { useState } from 'react'
import { makeStyle } from './aic-invite-step-1.styles'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'

interface IAicInviteStep1 {
  setVerificationState: FunctionType
  email: string
  setEmail: FunctionType
  refreshPage: FunctionType
}
export const AicInviteStep1: React.FC<IAicInviteStep1> = observer(({ setVerificationState, email, setEmail, refreshPage }) => {
  const { colors } = useTheme()
  const styles = makeStyle(colors)
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const store = useStores()
  const { postAicInviteData, inviteErrorMessage, updateInviteErrorMessage } = store.AICStore

  const onSubmit = async (): Promise<void> => {
    if (!email || email?.length < 2) return
    setIsLoading(true)
    const response = await postAicInviteData(email)
    setIsLoading(false)
    if (response?.requestStatus === 'success') {
      refreshPage()
      setVerificationState(1)
    }
    trackEventCleverTap(TRACK_EVENTS.AIC_DB_INVITE_STATUS, StoreRef.store.AuthStore, {
      status: response?.requestStatus === 'success' ? true : false,
      error: inviteErrorMessage
    })
  }
  const handleEmailChange = (newEmail = ''): void => {
    setEmail(newEmail)
    updateInviteErrorMessage('')
  }

  const handlePassword = (): null => null

  return (
    <>
      <CustomView style={styles.InnerContainer1}>
        <CustomImage source={getImage('image_aic_invite_message')} style={styles.ImageAicIcons} />
        <CustomText style={styles.TextStyle}>ALL-IN CLUB Invite</CustomText>
      </CustomView>

      <CustomView style={styles.InnerContainer2}>
        <CustomText style={styles.TitleStyle}>Share the ALL-IN CLUB invite with a friend</CustomText>
        <BetterInput
          placeholder={'User Name/Mobile Number'}
          keyboardType={'email-address'}
          value={email}
          returnKeyType={'done'}
          autoCapitalize={'none'}
          placeholderStyle={inviteErrorMessage ? styles.ErrorPlaceholderStyle : styles.PlaceholderStyle}
          containerStyle={inviteErrorMessage ? styles.ErrorInputContainer : styles.BetterInputContainer}
          errorTextStyle={styles.ErrorTextStyle}
          isError={inviteErrorMessage}
          errorText={inviteErrorMessage}
          onChangeText={handleEmailChange}
          onSubmitEditing={onSubmit}
          style={styles.InputStyle}
          isUnderline={false}
          maxLength={50}
          autoFocus={false}
          editable={!isLoading}
        />
        {/* Commenting this code to enable suggestion */}
        {/* <CustomView style={styles.HiddenInput}>
          <BetterInput value={''} secureTextEntry={true} onChangeText={handlePassword} />
        </CustomView> */}
        <CustomView style={styles.TransitionContainer}>
          <CustomText style={styles.BodyTextStyle}>Terms and Condition</CustomText>
          <CustomView style={styles.PointsContainer}>
            <CustomText style={styles.Dot}>•</CustomText>
            <CustomText style={styles.BodyDetailTextStyle}>Each user can send only one invite.</CustomText>
          </CustomView>
          <CustomView style={styles.PointsContainer}>
            <CustomText style={styles.Dot}>•</CustomText>
            <CustomText style={styles.BodyDetailTextStyle}>Invited friends will receive 1-month free access</CustomText>
          </CustomView>
        </CustomView>

        <CustomButton
          title="Send"
          type="solid"
          isLoading={isLoading}
          disabled={isLoading || (!email || email?.length < 2) || !!inviteErrorMessage}
          style={styles.ChangeNowBtn}
          titleStyle={styles.ChangeNowBtnText}
          loaderColor={colors.palette.white}
          onPress={onSubmit}
          disabledContainerStyle={styles.ButtonDisabledContainer}
        />
      </CustomView>
    </>
  )
})
