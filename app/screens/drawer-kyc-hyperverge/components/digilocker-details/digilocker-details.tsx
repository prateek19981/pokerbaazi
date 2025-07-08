import React, { useEffect, useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'

import { CustomButton, CustomImage, CustomLottieView, CustomScrollView, CustomText, CustomView, EmailDialog } from '@components'
import { throttle, images } from '@utils'
import { Logger } from '@services'
import { useTheme } from '@theme'

import { makeStyles } from './digilocker-details.styles'
import { useStores } from '@models'
import { KYC_WORKFLOWS } from '@constants'
import { AppState, AppStateStatus } from 'react-native'
import { Lotties, getImage } from '@assets'

interface DigilockerDetailsProps {
  onClickLetsBegin: FunctionType
  onBackButtonPress: FunctionType
}
export const DigilockerDetails: React.FunctionComponent<DigilockerDetailsProps> = observer((props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const { onClickLetsBegin, onBackButtonPress } = props
  const throttleOnClickLetsBegin = throttle(() => {
    Logger.info('KYC: throttleOnClickLetsBegin')
    onClickLetsBegin()
  }, 1000)
  const [showEmail, setShowEmail] = useState(false)
  const store = useStores()
  const { kycActiveWorkflow, kycIsUnableToFetch, reKycStatus, reKycWorkflow } = store.UserStore

  const isLottiePlayable = useRef(null)
  const lottieRef1 = useRef(null)
  const lottieRef2 = useRef(null)

  const workFlow = reKycStatus ? reKycWorkflow : kycActiveWorkflow

  const playLotties = (): void => {
    if (isLottiePlayable.current) {
      lottieRef1.current?.play()
      lottieRef2.current?.play()
    }
  }
  const handleAppStateChange = (nextAppState: AppStateStatus): void => {
    if (nextAppState === 'active') {
      playLotties()
    }
  }
  useEffect(() => {
    if (workFlow === KYC_WORKFLOWS.EMAIL) {
      setShowEmail(true)
    }
    const subscription = AppState.addEventListener('change', handleAppStateChange)
    return (): void => {
      subscription.remove()
    }
  }, [])

  useEffect(() => {
    const timerRef = setTimeout(() => {
      if (!(showEmail || kycIsUnableToFetch)) {
        isLottiePlayable.current = true
        playLotties()
      }
    }, 200)
    return (): void => {
      clearTimeout(timerRef)
    }
  }, [showEmail, kycIsUnableToFetch])

  return (
    <>
      <CustomScrollView contentContainerStyle={styles.DigilockerDocuments}>
        <CustomImage source={getImage('image_kyc_digilocker_bg')} style={styles.ScreenBackground} />
        <CustomView style={styles.DigilockerDocumentsContainer}>
          <CustomText style={styles.DigilockerDocumentsTitle}>Digilocker - An Initiative Towards Paperless Governance</CustomText>
          <CustomView style={styles.NeedContainer}>
            <CustomView style={styles.Row}>
              <CustomImage source={getImage('image_kyc_digilocker_img')} style={styles.LockIcon} />
              <CustomText style={styles.LockIconText}>Why Digilocker?</CustomText>
            </CustomView>
            <CustomText style={styles.DescriptionText}>
              {'Digilocker automatically verifies the documents that are needed to complete your KYC verification on PokerBaazi.'}
            </CustomText>
            <CustomView style={[styles.Row, styles.GreenStrip]}>
              <CustomView style={styles.ShieldCircle}>
                <CustomImage source={getImage('image_kyc_shield')} style={styles.ShieldImage} />
              </CustomView>
              <CustomText style={styles.ShieldText}>Your data is 100% safe and secure</CustomText>
            </CustomView>
          </CustomView>

          <CustomView style={styles.MakeSureContainer}>
            <CustomView style={styles.Row}>
              <CustomImage source={getImage('image_kyc_info')} style={styles.InfoIcon} />
              <CustomText style={styles.InfoIconText}>
                {'Please ensure that Aadhaar Card & PAN \nCard are selected in the final screen.'}
              </CustomText>
            </CustomView>
            <CustomView style={styles.IssuedContainer}>
              <CustomView style={styles.Row}>
                <CustomImage source={images.image_arrow_forward} style={[styles.ArrowIcon, styles.ArrowDownIcon]} />
                <CustomText style={styles.NameText}>{'Issued Documents (3)'}</CustomText>
              </CustomView>
              <CustomView style={styles.Row}>
                <CustomView style={styles.SpaceView} />
                <CustomText style={[styles.NameText, styles.MarginVertical4]}>{'Aadhaar Card (XXXX)'}</CustomText>
                <CustomLottieView
                  source={Lotties.KYCCheckbox}
                  // key={`checkbox-1-${!showEmail}`}
                  autoPlay={false}
                  loop={false}
                  ref={lottieRef1}
                  style={styles.CheckIcon}
                />
              </CustomView>
              <CustomView style={styles.Row}>
                <CustomView style={styles.SpaceView} />
                <CustomText style={[styles.NameText, styles.MarginVertical4]}>{'Driving License (XXXX)'}</CustomText>
              </CustomView>
              <CustomView style={styles.Row}>
                <CustomView style={styles.SpaceView} />
                <CustomText style={[styles.NameText, styles.MarginVertical4]}>{'PAN Verification Record (XXXX)'}</CustomText>
                <CustomLottieView
                  source={Lotties.KYCCheckbox}
                  // key={`checkbox-2-${!showEmail}`}
                  autoPlay={false}
                  loop={false}
                  ref={lottieRef2}
                  style={styles.CheckIcon}
                />
              </CustomView>
            </CustomView>
          </CustomView>

          <CustomView style={styles.BottomAction}>
            <CustomButton
              title="Proceed to Digilocker"
              type="solid"
              style={styles.ProceedButton}
              titleStyle={styles.ProceedButtonText}
              onPress={throttleOnClickLetsBegin}
            />
          </CustomView>
        </CustomView>
      </CustomScrollView>
      <EmailDialog placeHolders={{}} isVisible={showEmail} onModalHide={() => setShowEmail(false)} onBackButtonPress={onBackButtonPress} />
    </>
  )
})
