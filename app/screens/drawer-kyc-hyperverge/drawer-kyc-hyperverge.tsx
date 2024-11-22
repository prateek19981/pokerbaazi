import React, { useEffect, useState } from 'react'
import { BackHandler, NativeEventSubscription, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useIsFocused, useNavigation } from '@react-navigation/native'

import { CustomImage, CustomTouchableOpacity, IconHeader, LoadProgress, ScreenHeader } from '@components'

import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'

import { ALL_SCREEN, DIALOG_STATE, HYPER_KYC_STATUS, KYC_WORKFLOWS, SnackbarStatus } from '@constants'
import { useTheme } from '@theme'

import { makeStyles } from './drawer-kyc-hyperverge.styles'
import { ShieldInfoDialog } from './components/shield-info-dialog/shield-info-dialog'
import { KycInstructions } from './components/kyc-instructions/kyc-instructions'
import { DigilockerDetails } from './components/digilocker-details/digilocker-details'
import { KycLoading } from './components/kyc-loading/kyc-loading'
import { PanDetails } from './components/pan-details/pan-details'
import { SelfieDetails } from './components/selfie-details/selfie-details'
import { KycCompletion } from './components/kyc-completion/kyc-completion'
import { KycRejected } from './components/kyc-rejected/kyc-rejected'
import { KycPending } from './components/kyc-pending/kyc-pending'
import { BannedState } from './components/banned-state'
import { AddressManualKyc } from './components/address-manual-kyc/address-manual-kyc'
import { UnableToFetchDialog } from './components/unable-to-fetch-dialog/unable-to-fetch-dialog'
import { getImage } from '@assets'

const screenId = 'DrawerHyperKyc'
interface DrawerHyperKycProps {
  route?: any
}

export const DrawerHyperKyc: React.FunctionComponent<DrawerHyperKycProps> = observer((props) => {
  const store = useStores()
  const navigation = useNavigation()

  const { isOpenedFromMyInfoAfterKYC, isOpenedFromMyInfo } = props?.route?.params || {}
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const isFocused = useIsFocused()

  const {
    launchDigilocker,
    kycFetchingSteps,
    resetNewKycSate,
    kycActiveWorkflow,
    kycLastAttemptTime,
    kycDocDetails,
    isKycDone,
    kycShowManualKyc,
    updateKycIsUnableToFetch,
    isKycApiLoading,
    reKycStatus,
    reKycDocDetails,
    reKycWorkflow,
    updateReKycStatus,
    reKycCount
  } = store.UserStore
  const { kycConfig } = store.AppStaticConfigStore

  const workFlow = reKycStatus ? reKycWorkflow : kycActiveWorkflow
  const docDetails = reKycStatus ? reKycDocDetails : kycDocDetails

  const checkStatusIfAnyoneExist = (statusValue: string): boolean => {
    const docsKeys = Object.keys(docDetails)
    return docsKeys.reduce((ac, current) => ac || docDetails[current].status === statusValue, false)
  }
  const isAnyWorkFlowNotStarted = checkStatusIfAnyoneExist(HYPER_KYC_STATUS.NOT_VERIFIED)
  const isFailed = checkStatusIfAnyoneExist(HYPER_KYC_STATUS.FAILED)
  const isRejected = !isFailed && checkStatusIfAnyoneExist(HYPER_KYC_STATUS.REJECTED)
  const isPending =
    workFlow === KYC_WORKFLOWS.STATUS_SCREEN && !isFailed && !isAnyWorkFlowNotStarted && checkStatusIfAnyoneExist(HYPER_KYC_STATUS.PENDING)

  const [isLoading, setLoading] = useState(true)
  const [isVisible, setVisible] = useState(false)
  const [isLetsBegin, setIsLetsBegin] = useState(false)
  const [isKycRejected, setIsKycRejected] = useState(isRejected)
  const [isEnteredInRejectedFlow, setIsEnteredInRejectedFlow] = useState(false)

  const [isMountedAndDataFetched, setIsMountedAndDataFetched] = useState(false)

  useEffect(() => {
    ;((): void => {
      if (!isLoading && !isKycApiLoading) {
        setIsKycRejected(isRejected)
        if (workFlow === KYC_WORKFLOWS.STATUS_SCREEN) {
          setIsEnteredInRejectedFlow(false)
        }
        const showFailedStateAtMount = isMountedAndDataFetched || workFlow === KYC_WORKFLOWS.ADDRESS_OCR
        const panDocComment = docDetails.pan.docComment || ''
        const panNotFailedMessage = 'Pan details not captured from digilocker'
        if (
          (workFlow === KYC_WORKFLOWS.ADDRESS_OCR || isFailed) &&
          showFailedStateAtMount &&
          !(workFlow === KYC_WORKFLOWS.PAN_OCR && panDocComment.includes(panNotFailedMessage))
        ) {
          updateKycIsUnableToFetch(true)
        } else {
          updateKycIsUnableToFetch(false)
        }
        setIsMountedAndDataFetched(true)
      }
    })()
  }, [isLoading, isKycApiLoading, isFailed])

  useEffect(() => {
    ;(async (): Promise<void> => {
      setLoading(true)
      const kycStatusData = await store.UserStore.getKycStatus()
      if (kycStatusData?.kycStatus) {
        await store.UserStore.getCashierRelatedData()
      }

      if (kycStatusData?.kycDocDetails?.email?.status !== 'verified') {
        trackEventCleverTap(TRACK_EVENTS.KYC_INTRO_SCREEN_VIEWED, store?.AuthStore, { source: store?.NavigationState.previousRouteName })
      }
      setLoading(false)
    })()
    return (): void => resetNewKycSate()
  }, [])

  const openDialog = (header, message, note = '', status = DIALOG_STATE.NONE, buttons = []): void => {
    store.ToasterStore.showDialog({ id: screenId, status, header, message, note, buttons, disableDark: true }, { translate: false })
  }
  useEffect(() => {
    if (typeof reKycWorkflow != 'string') updateReKycStatus(true)
    else updateReKycStatus()
  }, [reKycWorkflow])

  const onBackButtonPress = (): void => {
    if (
      (((isKycDone && reKycStatus === '') || isPending || (isRejected && !workFlow)) && !kycFetchingSteps.steps.length) ||
      (isOpenedFromMyInfo && reKycStatus)
    ) {
      navigation.goBack()
    } else {
      trackEventCleverTap(TRACK_EVENTS.KYC_EXIT_INITAITED, store?.AuthStore, {
        source: store?.NavigationState.currentRouteName,
        kyc_type: reKycStatus ? 'rekyc' : 'new',
        rekyc_count: reKycCount
      })
      openDialog('Exit KYC', 'Are you sure you want to exit KYC?', null, DIALOG_STATE.REQUESTED, [
        {
          actionText: 'No',
          action: (): void => {
            trackEventCleverTap(TRACK_EVENTS.KYC_EXIT_STATUS, store?.AuthStore, {
              source: store?.NavigationState.currentRouteName,
              button: 'no',
              kyc_type: reKycStatus ? 'rekyc' : 'new',
              rekyc_count: reKycCount
            })
          }
        },
        {
          actionText: 'Yes',
          action: (): void => {
            trackEventCleverTap(TRACK_EVENTS.KYC_EXIT_STATUS, store?.AuthStore, {
              source: store?.NavigationState.currentRouteName,
              button: 'yes',
              kyc_type: reKycStatus ? 'rekyc' : 'new',
              rekyc_count: reKycCount
            })
            navigation.goBack()
          },
          style: { button: styles.CancelButton, text: styles.CancelText }
        }
      ])
    }
  }

  const onHardwareBackPress = (): boolean => {
    onBackButtonPress()
    return true
  }
  useEffect(() => {
    let hardwareBackListener: NativeEventSubscription
    if (isFocused) {
      hardwareBackListener = BackHandler.addEventListener('hardwareBackPress', onHardwareBackPress)
    } else {
      hardwareBackListener?.remove()
    }
    return (): void => {
      hardwareBackListener?.remove()
    }
  }, [isFocused])

  const onModalHide = (): void => {
    setVisible(false)
  }

  const HeaderRightComponent = (
    <CustomTouchableOpacity
      onPress={() => {
        trackEventCleverTap(TRACK_EVENTS.KYC_SHIELD_CLICKED, store?.AuthStore, {
          source: store?.NavigationState.currentRouteName,
          kyc_type: reKycStatus ? 'rekyc' : 'new',
          rekyc_count: reKycCount
        })
        setVisible(true)
      }}
    >
      <CustomImage source={getImage('image_kyc_shield')} style={styles.ShieldLogo} />
    </CustomTouchableOpacity>
  )

  const onClickLetsBegin = (): void => {
    trackEventCleverTap(TRACK_EVENTS.KYC_STARTED, store?.AuthStore, {
      kyc_type: reKycStatus ? 'rekyc' : 'new',
      rekyc_count: reKycCount
    })
    setIsLetsBegin(true)
  }

  const getKycScreenName = (): string => {
    let activeScreen = ALL_SCREEN.INSTRUCTION
    if (isLoading || !isMountedAndDataFetched) {
      activeScreen = ALL_SCREEN.MAIN_LOADING
    } else if (kycFetchingSteps.steps.length) {
      activeScreen = ALL_SCREEN.LOADING
    } else if (isKycDone) {
      activeScreen = ALL_SCREEN.DONE
    } else if (!kycActiveWorkflow || (isKycRejected && !isEnteredInRejectedFlow)) {
      activeScreen = ALL_SCREEN.REJECTED
    } else if (kycActiveWorkflow === KYC_WORKFLOWS.EMAIL && !isLetsBegin) {
      activeScreen = ALL_SCREEN.INSTRUCTION
    } else if (kycShowManualKyc) {
      activeScreen = ALL_SCREEN.ADDRESS_OCR
    } else if (
      kycActiveWorkflow === KYC_WORKFLOWS.EMAIL ||
      kycActiveWorkflow === KYC_WORKFLOWS.ADDRESS_OCR ||
      kycActiveWorkflow === KYC_WORKFLOWS.DIGILOCKER_WORKFLOW
    ) {
      activeScreen = ALL_SCREEN.DIGILOCKER
    } else if (kycActiveWorkflow === KYC_WORKFLOWS.CONSENT_REQUIRED || kycActiveWorkflow === KYC_WORKFLOWS.ADDITIONAL_DOC_REQUIRED) {
      activeScreen = ALL_SCREEN.BANNED_STATE
    } else if (kycActiveWorkflow === KYC_WORKFLOWS.PAN_OCR) {
      activeScreen = ALL_SCREEN.PAN_OCR
    } else if (kycActiveWorkflow === KYC_WORKFLOWS.SELFIE_CAPTURE) {
      activeScreen = ALL_SCREEN.SELFIE_CAPTURE
    } else if (isPending) {
      activeScreen = ALL_SCREEN.PENDING
    }
    return activeScreen
  }

  const getReKycScreenName = (): string => {
    let activeScreen = ALL_SCREEN.DONE
    if (isLoading || !isMountedAndDataFetched) {
      activeScreen = ALL_SCREEN.MAIN_LOADING
    } else if (kycFetchingSteps.steps.length) {
      activeScreen = ALL_SCREEN.LOADING
    } else if ((!reKycWorkflow && typeof reKycWorkflow === 'string') || (isKycRejected && !isEnteredInRejectedFlow)) {
      activeScreen = ALL_SCREEN.REJECTED
    } else if (isPending) {
      activeScreen = ALL_SCREEN.PENDING
    } else if (isOpenedFromMyInfo) {
      activeScreen = ALL_SCREEN.DONE
    } else if (reKycWorkflow === KYC_WORKFLOWS.EMAIL && !isLetsBegin) {
      activeScreen = ALL_SCREEN.INSTRUCTION
    } else if (kycShowManualKyc) {
      activeScreen = ALL_SCREEN.ADDRESS_OCR
    } else if (
      reKycWorkflow === KYC_WORKFLOWS.EMAIL ||
      reKycWorkflow === KYC_WORKFLOWS.ADDRESS_OCR ||
      reKycWorkflow === KYC_WORKFLOWS.DIGILOCKER_WORKFLOW
    ) {
      activeScreen = ALL_SCREEN.DIGILOCKER
    } else if (reKycWorkflow === KYC_WORKFLOWS.CONSENT_REQUIRED || reKycWorkflow === KYC_WORKFLOWS.ADDITIONAL_DOC_REQUIRED) {
      activeScreen = ALL_SCREEN.BANNED_STATE
    } else if (reKycWorkflow === KYC_WORKFLOWS.PAN_OCR) {
      activeScreen = ALL_SCREEN.PAN_OCR
    } else if (reKycWorkflow === KYC_WORKFLOWS.SELFIE_CAPTURE) {
      activeScreen = ALL_SCREEN.SELFIE_CAPTURE
    }
    return activeScreen
  }
  const screenName = reKycStatus ? getReKycScreenName() : getKycScreenName()
  const kycComponents = {
    [ALL_SCREEN.MAIN_LOADING]: <LoadProgress disableDark={true} visible={isLoading} />,
    [ALL_SCREEN.LOADING]: <KycLoading />,
    [ALL_SCREEN.DONE]: (
      <KycCompletion onClickSkip={() => navigation.navigate('Cashier')} isOpenedFromMyInfoAfterKYC={isOpenedFromMyInfoAfterKYC} />
    ),
    [ALL_SCREEN.REJECTED]: <KycRejected setIsKycFailed={setIsKycRejected} setIsEnteredInRejectedFlow={setIsEnteredInRejectedFlow} />,
    [ALL_SCREEN.INSTRUCTION]: <KycInstructions onClickLetsBegin={onClickLetsBegin} />,
    [ALL_SCREEN.ADDRESS_OCR]: <AddressManualKyc />,
    [ALL_SCREEN.DIGILOCKER]: (
      <DigilockerDetails
        onClickLetsBegin={() => {
          trackEventCleverTap(TRACK_EVENTS.KYC_DIGILOCKER_INITIATED, store?.AuthStore, {
            kyc_type: reKycStatus ? 'rekyc' : 'new',
            rekyc_count: reKycCount
          })
          if (docDetails.address.attemptCount >= kycConfig.maxKycAttemptCount) {
            store.ToasterStore.showSnackbar({ status: SnackbarStatus.ERROR, error: 'kycAttemptExhausted' })
          } else {
            launchDigilocker()
          }
        }}
        onBackButtonPress={onBackButtonPress}
      />
    ),
    [ALL_SCREEN.BANNED_STATE]: <BannedState isHardBannedState={workFlow === KYC_WORKFLOWS.ADDITIONAL_DOC_REQUIRED} reKycStatus={reKycStatus} reKycCount={reKycCount}/>,
    [ALL_SCREEN.PAN_OCR]: <PanDetails />,
    [ALL_SCREEN.SELFIE_CAPTURE]: <SelfieDetails />,
    [ALL_SCREEN.PENDING]: <KycPending kycLastAttemptTime={kycLastAttemptTime} />
  }
  const renderHeader = (): React.JSX.Element | null => {
    if (screenName === ALL_SCREEN.MAIN_LOADING) {
      return null
    } else if (screenName === ALL_SCREEN.REJECTED || screenName === ALL_SCREEN.PENDING || screenName === ALL_SCREEN.DONE) {
      return (
        <ScreenHeader
          title=""
          leftComponent={
            <IconHeader
              onPress={onBackButtonPress}
              icon={'header-back'}
              size={34}
              color={colors.palette.black212}
              style={styles.IconBack}
              hitSlop={styles.IconBackHitSlop}
            />
          }
          containerStyle={styles.WhiteHeaderStyle}
        />
      )
    } else {
      const kycTitle = workFlow === KYC_WORKFLOWS.EMAIL && !isLetsBegin ? '' : 'KYC'
      const headerTitle = kycShowManualKyc && !kycFetchingSteps.steps.length ? 'Upload KYC' : kycTitle
      return (
        <ScreenHeader
          title={headerTitle}
          onBackButtonPress={onBackButtonPress}
          rightComponent={HeaderRightComponent}
          containerStyle={styles.HeaderStyle}
        />
      )
    }
  }

  return (
    <View style={styles.Container}>
      {renderHeader()}
      {kycComponents[screenName]}
      {!kycFetchingSteps.steps.length && screenName != ALL_SCREEN.DONE && <UnableToFetchDialog />}
      <ShieldInfoDialog isVisible={isVisible} onModalHide={onModalHide} />
    </View>
  )
})
