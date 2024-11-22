import React, { useEffect, useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'

import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import {
  CustomImage,
  CustomLottieView,
  CustomScrollView,
  CustomText,
  CustomTouchableOpacity,
  CustomView,
  CustomButton,
  ReKycTimer
} from '@components'
import { DATE_FORMAT, deeplinkNavigate, REDIRECTION_TYPE, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useTheme } from '@theme'

import { makeStyles } from './kyc-completion.styles'
import Collapsible from 'react-native-collapsible'
import { useStores } from '@models'
import { StackActions, useNavigation } from '@react-navigation/native'
import { formatDate } from '@baazi-games/js-common-utils/src/date'
import { ADDRESS_DOC_TYPE, ADDRESS_TYPE_MAP, HYPER_KYC_STATUS, KYC_DOC_STATUS, RE_KYC_STATUS, SUPPORT_DOC_TYPE } from '@constants'
import { AppState, AppStateStatus, Linking } from 'react-native'
import { Lotties, getImage } from '@assets'

interface KycCompletionProps {
  onClickSkip?: FunctionType
  isShowingFromMyInfo?: boolean
  isOpenedFromMyInfoAfterKYC?: boolean
}

export const KycCompletion: React.FunctionComponent<KycCompletionProps> = observer((props) => {
  const { isOpenedFromMyInfoAfterKYC } = props

  const store = useStores()
  const { colors } = useTheme()

  const navigation = useNavigation()
  const { kycDocDetails, account: bankDetails, reKycStatus, kycExpiry, depositLimit, reKycCount } = store.UserStore
  const { address, pan } = kycDocDetails
  const { reKycDate } = store.AppStateStore
  const { kycConfig } = store.AppStaticConfigStore
  const lottieRef = useRef(null)

  const handleAppStateChange = (nextAppState: AppStateStatus): void => {
    if (nextAppState === 'active') {
      lottieRef.current?.play()
    }
  }

  useEffect(() => {
    const subscription = AppState.addEventListener('change', handleAppStateChange)
    return (): void => {
      subscription.remove()
    }
  }, [])

  const activeAddressType = ADDRESS_TYPE_MAP[address.type]
  const moreThan10Days = reKycStatus === RE_KYC_STATUS.GRACE
  const reKycExpired = reKycStatus === RE_KYC_STATUS.EXPIRED
  const styles = makeStyles(colors, moreThan10Days)
  const reKycImageSource = moreThan10Days ? 'image_orange_warning' : 'image_red_warning'

  const [isAddressCollapsed, setIsAddressCollapsed] = useState(false)
  const addressAnimation = useSharedValue(180, true)

  const [isPanCollapsed, setIsPanCollapsed] = useState(true)
  const panAnimation = useSharedValue(0, true)

  const [showConfettiLottie, setShowConfettiLottie] = useState(false)

  const addressAnimationStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: addressAnimation.value + 'deg' }]
  }))
  const panAnimationStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: panAnimation.value + 'deg' }]
  }))

  const handleCollapse = (state: boolean, type = 'address'): void => {
    const angle = !state ? 180 : 0
    if (type === 'address') {
      setIsAddressCollapsed(state)
      addressAnimation.value = withTiming(angle, {
        duration: 200
      })
    } else {
      setIsPanCollapsed(state)
      panAnimation.value = withTiming(angle, {
        duration: 200
      })
    }
  }

  const getHeaderText = (status: string): string => {
    switch (status) {
      case RE_KYC_STATUS.GRACE:
        return 'Your KYC is about to expire'
      case RE_KYC_STATUS.URGENT:
        return 'KYC expires Today!'
      case RE_KYC_STATUS.CRITICAL:
        return 'KYC expires in a few days'
      case RE_KYC_STATUS.EXPIRED:
        return 'Your KYC Has Expired'
    }
    return ''
  }

  const handleDocRedirection = async (): Promise<void> => {
    const supported = await Linking.canOpenURL(address.docUrl)
    if (supported) {
      deeplinkNavigate({
        redirectionType: REDIRECTION_TYPE.WEBLINK,
        redirectionParams: { redirectionUrl: address.docUrl, browserRedirection: 'external' }
      })
    }
  }

  useEffect(() => {
    setShowConfettiLottie(true)
    let timeoutID = null
    if (!isOpenedFromMyInfoAfterKYC) {
      timeoutID = setTimeout(() => {
        handleCollapse(true, 'address')
      }, 2000)
    }
    return (): void => {
      timeoutID && clearTimeout(timeoutID)
    }
  }, [])
  const getHeaderComponent = (): React.JSX.Element => {
    switch (activeAddressType) {
      case ADDRESS_DOC_TYPE.PASSPORT:
        return (
          <CustomView style={[styles.DocCardHeaderStyle, styles.DocPassportCardHeaderStyle]}>
            <CustomImage source={getImage('image_kyc_passport_head')} style={styles.PassportStyle} />
          </CustomView>
        )
      case ADDRESS_DOC_TYPE.DL:
        return (
          <CustomView style={[styles.DocCardHeaderStyle, styles.DocDLCardHeaderStyle]}>
            <CustomText style={styles.DlHeaderTitle}>Transport Department Govt. of India</CustomText>
          </CustomView>
        )
      case ADDRESS_DOC_TYPE.VOTER:
        return (
          <CustomView style={styles.DocCardHeaderStyle}>
            <CustomImage source={getImage('image_kyc_voter_card_head')} style={styles.VoterIdStyle} />
          </CustomView>
        )
      case ADDRESS_DOC_TYPE.AADHAAR:
      default:
        return (
          <CustomView style={styles.DocCardHeaderStyle}>
            <CustomImage source={getImage('image_kyc_aadhaar_header')} style={styles.AadhaarStyle} />
          </CustomView>
        )
    }
  }
  const hideSupportIcon = true
  return (
    <CustomScrollView contentContainerStyle={styles.KycCompletion}>
      {!isOpenedFromMyInfoAfterKYC
        ? (
          <>
            <CustomImage source={getImage('image_kyc_circle_tick')} style={styles.HeaderTickStyle} resizeMode={'contain'} />
            <CustomText style={styles.KycCompletionTitle}>Congratulations!</CustomText>
            <CustomText style={styles.KycCompletionSubtitle}>{'You have completed your KYC verification successfully.'}</CustomText>

            {!hideSupportIcon && (
              <CustomTouchableOpacity
                onPress={() => deeplinkNavigate({ redirectionType: REDIRECTION_TYPE.CHAT_BOT })}
                style={styles.SupportView}
              >
                <CustomImage source={getImage('image_kyc_support_icon')} style={styles.SupportIconStyle} />
                <CustomText style={styles.SupportText}>Support</CustomText>
              </CustomTouchableOpacity>
            )}

            {showConfettiLottie && (
              <CustomLottieView
                source={Lotties.CashierConfetti}
                style={styles.ConfettiLottie}
                autoPlay={true}
                loop={false}
                ref={lottieRef}
                onAnimationFinish={() => setShowConfettiLottie(false)}
              />
            )}
          </>
        )
        : reKycStatus
          ? (
            <>
              <CustomImage source={getImage(reKycImageSource)} style={styles.HeaderTickInfoStyle} resizeMode={'contain'} />
              <CustomText style={styles.ReKycHeader}>{getHeaderText(reKycStatus)}</CustomText>
              <CustomText
                style={styles.ReKycSubHeading}
              >{`${reKycExpired ? 'Expired on' : 'Valid upto'} ${formatDate(kycExpiry, DATE_FORMAT.Do_MMM_YYYY)}`}</CustomText>
            </>
          )
          : (
            <>
              <CustomImage source={getImage('image_kyc_circle_tick')} style={styles.HeaderTickInfoStyle} resizeMode={'contain'} />
              <CustomText style={[styles.KycCompletionSubtitle, styles.KycCompletionInfoSubtitle]}>
                {'Your PokerBaazi account is KYC verified.\nHere are your details:'}
              </CustomText>
              <CustomText
                style={styles.KycExpTime}
              >{`Valid upto ${formatDate(kycExpiry, DATE_FORMAT.Do_MMM_YYYY)}`}</CustomText>
            </>
          )}
      {reKycStatus && (
        <CustomView>
          <CustomView style={styles.SubTopContainer}>
            {reKycExpired
              ? (
                <CustomText style={styles.TopSubHeader}>{'Urgent Action Required'}</CustomText>
              )
              : (
                <CustomView style={styles.ReKycHeaderContainer}>
                  {!moreThan10Days && <CustomText style={styles.TopSubHeader}>{'Only '}</CustomText>}
                  <ReKycTimer
                    expiryDate={reKycDate}
                    textStyle={styles.TopSubHeader}
                    clockStyle={styles.Clock}
                    backgroundStyle={styles.TimerContainer}
                    isKycScreen={true}
                  />
                  <CustomText style={styles.TopSubHeader}>{' left to update KYC'}</CustomText>
                </CustomView>
              )}

            <CustomText style={styles.SubInfo}>
              {reKycExpired
                ? `Your withdrawals are disabled, and deposit limit has been reduced to ₹${depositLimit}.`
                : 'Update your KYC to ensure unrestricted withdrawals and no limits on deposits.'}
            </CustomText>
            {reKycExpired && <CustomText style={[styles.SubInfo, styles.UpdateText]}>Update now to restore full access.</CustomText>}
          </CustomView>

          <CustomView style={styles.BottomContainer}>
            <CustomText style={styles.SubHeader}>{'Why Update Your KYC?'}</CustomText>
            <CustomText style={styles.SubInfo}>
              {`As per regulations, your KYC needs to be updated every ${kycConfig.reKycTimePeriodInYears} years to maintain account security and compliance.`}
            </CustomText>
          </CustomView>
        </CustomView>
      )}
      {!reKycExpired && (
        <CustomView style={styles.DocContainer}>
          <CustomView style={styles.DocRowBorderBottom}>
            <CustomTouchableOpacity
              activeOpacity={1}
              style={styles.DocRow}
              onPress={() => {
                handleCollapse(!isAddressCollapsed, 'address')
                trackEventCleverTap(TRACK_EVENTS.KYC_SUCCESS_SCREEN_CTA_CLICKED, store?.AuthStore, {
                  expandable: 'Aadhaar',
                  kyc_type: reKycStatus ? 'rekyc' : 'new',
                  rekyc_count: reKycCount
                })
              }}
            >
              <CustomImage source={getImage('image_kyc_circle_tick')} style={styles.TickStyle} />
              <CustomText style={styles.DocTitle}>{`${activeAddressType} Successfully Verified`}</CustomText>
              <Animated.View style={[styles.ArrowContainer, addressAnimationStyle]}>
                <CustomImage source={getImage('image_kyc_arrow_down')} style={styles.ArrowIcon} />
              </Animated.View>
            </CustomTouchableOpacity>
            <Collapsible collapsed={isAddressCollapsed}>
              {activeAddressType === ADDRESS_DOC_TYPE.BANNED_USER
                ? (
                  <CustomTouchableOpacity onPress={handleDocRedirection} style={styles.BannedRow}>
                    <CustomText
                      style={[styles.BannedDocText, address.supportDocType === 'affidavit_rent_agreement' && styles.DocNameLargeText]}
                    >
                      {address.type === 'support' ? SUPPORT_DOC_TYPE[address.supportDocType] : 'E-Consent'}
                    </CustomText>
                    <CustomView style={styles.BannedUploadBox}>
                      <CustomImage source={getImage('image_kyc_download_icon')} style={styles.BannedUploadIcon} />
                    </CustomView>
                  </CustomTouchableOpacity>
                )
                : (
                  <CustomView style={styles.DocCardStyle}>
                    {getHeaderComponent()}
                    <CustomView style={styles.DocCardBodyStyle}>
                      <CustomView style={styles.Row}>
                        <CustomView style={styles.RowCell}>
                          <CustomText style={styles.NameText}>Number:</CustomText>
                          <CustomText style={styles.ValueText}>{address.documentNumber}</CustomText>
                        </CustomView>
                        <CustomView style={styles.RowCell}>
                          <CustomText style={styles.NameText}>DOB:</CustomText>
                          <CustomText style={styles.ValueText}>
                            {formatDate(pan.dob, DATE_FORMAT.DD_MMM_YYYY, DATE_FORMAT.YYYY_MM_DD)}
                          </CustomText>
                        </CustomView>
                      </CustomView>
                      <CustomView style={[styles.Row, styles.MarginTop]}>
                        <CustomView style={styles.RowCell}>
                          <CustomText style={styles.NameText}>Address:</CustomText>
                          <CustomText style={styles.ValueText}>{address.documentAddress}</CustomText>
                        </CustomView>
                      </CustomView>
                    </CustomView>
                  </CustomView>
                )}
            </Collapsible>
          </CustomView>

          <CustomView style={styles.DocRowBorderBottom}>
            <CustomTouchableOpacity
              style={styles.DocRow}
              activeOpacity={1}
              onPress={() => {
                handleCollapse(!isPanCollapsed, 'pan')
                trackEventCleverTap(TRACK_EVENTS.KYC_SUCCESS_SCREEN_CTA_CLICKED, store?.AuthStore, {
                  expandable: 'PAN',
                  kyc_type: reKycStatus ? 'rekyc' : 'new',
                  rekyc_count: reKycCount
                })
              }}
            >
              <CustomImage source={getImage('image_kyc_circle_tick')} style={styles.TickStyle} />
              <CustomText style={styles.DocTitle}>PAN Successfully Verified</CustomText>
              <Animated.View style={[styles.ArrowContainer, panAnimationStyle]}>
                <CustomImage source={getImage('image_kyc_arrow_down')} style={styles.ArrowIcon} />
              </Animated.View>
            </CustomTouchableOpacity>
            <Collapsible collapsed={isPanCollapsed}>
              <CustomView style={styles.DocCardStyle}>
                <CustomView style={styles.DocPanCardHeaderStyle}>
                  <CustomImage source={getImage('image_kyc_pan_head')} style={styles.PanStyle} resizeMode={'contain'} />
                </CustomView>
                <CustomView style={styles.DocCardBodyStyle}>
                  <CustomView style={styles.Row}>
                    <CustomView style={styles.RowCell}>
                      <CustomText style={styles.NameText}>PAN Number:</CustomText>
                      <CustomText style={styles.ValueText}>{pan.documentNumber}</CustomText>
                    </CustomView>
                    <CustomView style={styles.RowCell}>
                      <CustomText style={styles.NameText}>DOB:</CustomText>
                      <CustomText style={styles.ValueText}>
                        {formatDate(pan.dob, DATE_FORMAT.DD_MMM_YYYY, DATE_FORMAT.YYYY_MM_DD)}
                      </CustomText>
                    </CustomView>
                  </CustomView>
                  <CustomView style={[styles.Row, styles.MarginTop]}>
                    <CustomView style={styles.RowCell}>
                      <CustomText style={styles.NameText}>Name:</CustomText>
                      <CustomText style={styles.ValueText}>{pan.name}</CustomText>
                    </CustomView>
                  </CustomView>
                </CustomView>
              </CustomView>
            </Collapsible>
          </CustomView>
          {kycDocDetails.selfie.status === HYPER_KYC_STATUS.VERIFIED && (
            <CustomView style={styles.DocRow}>
              <CustomImage source={getImage('image_kyc_circle_tick')} style={styles.TickStyle} />
              <CustomText style={styles.DocTitle}>Selfie Successfully Verified</CustomText>
            </CustomView>
          )}
        </CustomView>
      )}
      {reKycStatus && (
        <CustomButton
          title={'Update KYC'}
          containerStyle={styles.ButtonContainer}
          titleStyle={styles.ButtonText}
          onPress={() => {
            trackEventCleverTap(TRACK_EVENTS.KYC_REKYC_UPDATE_CLICKED, store?.AuthStore, {
              source: store.NavigationState.currentRouteName
            })
            navigation.navigate('DrawerKycWrapper')
          }}
        />
      )}
      {!reKycStatus && !(bankDetails?.upiStatus === KYC_DOC_STATUS.SUCCESS || bankDetails?.bankStatus === KYC_DOC_STATUS.SUCCESS) && (
        <>
          <CustomImage source={getImage('image_kyc_bank_icon')} style={styles.BankIconStyle} />
          <CustomText style={styles.BankIconText}>{'Add your bank account details to make unlimited withdrawals.'}</CustomText>
          <CustomView style={styles.BottomAction}>
            <CustomTouchableOpacity
              onPress={() => {
                trackEventCleverTap(TRACK_EVENTS.KYC_SUCCESS_SCREEN_CTA_CLICKED, store?.AuthStore, {
                  button: 'Add Bank',
                  kyc_type: reKycStatus ? 'rekyc' : 'new',
                  rekyc_count: reKycCount
                })
                navigation.dispatch(StackActions.replace('CashierWithdrawFunds'))
              }}
              style={styles.ProceedButton}
            >
              <CustomText style={styles.ProceedButtonText}>{'Add Bank Account'}</CustomText>
            </CustomTouchableOpacity>
            <CustomTouchableOpacity
              onPress={() => {
                trackEventCleverTap(TRACK_EVENTS.KYC_SUCCESS_SCREEN_CTA_CLICKED, store?.AuthStore, {
                  button: 'Skip Bank',
                  kyc_type: reKycStatus ? 'rekyc' : 'new',
                  rekyc_count: reKycCount
                })
                props.onClickSkip && props.onClickSkip()
              }}
              style={styles.SkipButton}
            >
              <CustomText style={styles.SkipButtonText}>{'Skip for now'}</CustomText>
            </CustomTouchableOpacity>
          </CustomView>
        </>
      )}
    </CustomScrollView>
  )
})
