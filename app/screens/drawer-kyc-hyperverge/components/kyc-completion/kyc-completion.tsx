import React, { useEffect, useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'

import Animated, { useSharedValue, useAnimatedStyle, withTiming } from 'react-native-reanimated'
import { CustomImage, CustomText, CustomTouchableOpacity, CustomView, CustomScrollView, CustomLottieView } from '@components'
import { DATE_FORMAT, deeplinkNavigate, images, REDIRECTION_TYPE, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useTheme } from '@theme'

import { makeStyles } from './kyc-completion.styles'
import Collapsible from 'react-native-collapsible'
import ConfettiLottie from '../../../cashier-payment-status/assets/confetti-lottie.json'
import { useStores } from '@models'
import { StackActions, useNavigation } from '@react-navigation/native'
import { formatDate } from '@baazi-games/js-common-utils/src/date'
import { HYPER_KYC_STATUS, addressTypeMap, AddressDocType, KycDocStatus } from '@constants'
import { AppState, AppStateStatus, Linking } from 'react-native'

interface KycCompletionProps {
  onClickSkip?: FunctionType
  isShowingFromMyInfo?: boolean
  isOpenedFromMyInfoAfterKYC?: boolean
}

export enum supportDocType {
  electricity_bill = 'Electricity Bill',
  gas_connection = 'Gas Connection Copy',
  water_bill = 'Water Bill',
  broadband = 'Broadband/Postpaid Bill',
  affidavit = 'Notarized Affidavit',
  affidavit_rent_agreement = 'Notarized Affidavit + Rent Agreement (1 file)',
}

export const KycCompletion: React.FunctionComponent<KycCompletionProps> = observer((props) => {
  const { isOpenedFromMyInfoAfterKYC } = props
  const store = useStores()
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const navigation = useNavigation()
  const { kycDocDetails, account: bankDetails } = store.UserStore
  const { address, pan } = kycDocDetails
  const lottieRef = useRef(null)

  const handleAppStateChange = (nextAppState: AppStateStatus) => {
    if (nextAppState === 'active') {
      lottieRef.current?.play()
    }
  }

  useEffect(() => {
    const subscription = AppState.addEventListener('change', handleAppStateChange)
    return () => {
      subscription.remove()
    }
  }, [])

  const activeAddressType = addressTypeMap[address.type]

  const [isAddressCollapsed, setIsAddressCollapsed] = useState(false)
  const addressAnimation = useSharedValue(180)

  const [isPanCollapsed, setIsPanCollapsed] = useState(true)
  const panAnimation = useSharedValue(0)

  const [showConfettiLottie, setShowConfettiLottie] = useState(false)

  const addressAnimationStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: addressAnimation.value + 'deg' }],
  }))
  const panAnimationStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: panAnimation.value + 'deg' }],
  }))

  const handleCollapse = (state: boolean, type = 'address') => {
    const angle = !state ? 180 : 0
    if (type === 'address') {
      setIsAddressCollapsed(state)
      addressAnimation.value = withTiming(angle, {
        duration: 200,
      })
    } else {
      setIsPanCollapsed(state)
      panAnimation.value = withTiming(angle, {
        duration: 200,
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
    return () => timeoutID && clearTimeout(timeoutID)
  }, [])
  const getHeaderComponent = () => {
    switch (activeAddressType) {
      case AddressDocType.PASSPORT:
        return (
          <CustomView style={[styles.DocCardHeaderStyle, styles.DocPassportCardHeaderStyle]}>
            <CustomImage source={images['image_kyc_passport_head']} style={styles.PassportStyle} />
          </CustomView>
        )
      case AddressDocType.DL:
        return (
          <CustomView style={[styles.DocCardHeaderStyle, styles.DocDLCardHeaderStyle]}>
            <CustomText style={styles.DlHeaderTitle}>Transport Department Govt. of India</CustomText>
          </CustomView>
        )
      case AddressDocType.VOTER:
        return (
          <CustomView style={styles.DocCardHeaderStyle}>
            <CustomImage source={images['image_kyc_voter_card_head']} style={styles.VoterIdStyle} />
          </CustomView>
        )
      case AddressDocType.AADHAAR:
      default:
        return (
          <CustomView style={styles.DocCardHeaderStyle}>
            <CustomImage source={images['image_kyc_aadhaar_header']} style={styles.AadhaarStyle} />
          </CustomView>
        )
    }
  }
  const hideSupportIcon = true
  return (
    <CustomScrollView contentContainerStyle={styles.KycCompletion}>
      {!isOpenedFromMyInfoAfterKYC ? (
        <>
          <CustomImage source={images['image_kyc_circle_tick']} style={styles.HeaderTickStyle} resizeMode={'contain'} />
          <CustomText style={styles.KycCompletionTitle}>Congratulations!</CustomText>
          <CustomText style={styles.KycCompletionSubtitle}>{`You have completed your KYC verification successfully.`}</CustomText>

          {!hideSupportIcon && (
            <CustomTouchableOpacity
              onPress={() => {
                deeplinkNavigate(navigation, { redirectionType: REDIRECTION_TYPE.CHAT_BOT }, store)
              }}
              style={styles.SupportView}
            >
              <CustomImage source={images['image_kyc_support_icon']} style={styles.SupportIconStyle} />
              <CustomText style={styles.SupportText}>Support</CustomText>
            </CustomTouchableOpacity>
          )}

          {showConfettiLottie && (
            <CustomLottieView
              source={ConfettiLottie}
              style={styles.ConfettiLottie}
              autoPlay={true}
              loop={false}
              ref={lottieRef}
              onAnimationFinish={() => setShowConfettiLottie(false)}
            />
          )}
        </>
      ) : (
        <>
          <CustomImage source={images['image_kyc_circle_tick']} style={styles.HeaderTickInfoStyle} resizeMode={'contain'} />
          <CustomText
            style={[styles.KycCompletionSubtitle, styles.KycCompletionInfoSubtitle]}
          >{`Your PokerBaazi account is KYC verified.\nHere are your details:`}</CustomText>
        </>
      )}

      <CustomView style={styles.DocContainer}>
        <CustomView style={styles.DocRowBorderBottom}>
          <CustomTouchableOpacity
            activeOpacity={1}
            style={styles.DocRow}
            onPress={() => {
              handleCollapse(!isAddressCollapsed, 'address')
              trackEventCleverTap(TRACK_EVENTS.KYC_SUCCESS_SCREEN_CTA_CLICKED, store?.AuthStore, {
                expandable: 'Aadhaar',
              })
            }}
          >
            <CustomImage source={images['image_kyc_circle_tick']} style={styles.TickStyle} />
            <CustomText style={styles.DocTitle}>{`${activeAddressType} Successfully Verified`}</CustomText>
            <Animated.View style={[styles.ArrowContainer, addressAnimationStyle]}>
              <CustomImage source={images['image_kyc_arrow_down']} style={styles.ArrowIcon} />
            </Animated.View>
          </CustomTouchableOpacity>
          <Collapsible collapsed={isAddressCollapsed}>
            {activeAddressType === AddressDocType.BANNED_USER ? (
              <CustomTouchableOpacity
                onPress={async () => {
                  const supported = await Linking.canOpenURL(address.docUrl)
                  if (supported) {
                    Linking.openURL(address.docUrl)
                  }
                }}
                style={styles.BannedRow}
              >
                <CustomText
                  style={[styles.BannedDocText, address.supportDocType === 'affidavit_rent_agreement' && styles.DocNameLargeText]}
                >
                  {address.type === 'support' ? supportDocType[address.supportDocType] : 'E-Consent'}
                </CustomText>
                <CustomView style={styles.BannedUploadBox}>
                  <CustomImage source={images['image_kyc_download_icon']} style={styles.BannedUploadIcon} />
                </CustomView>

              </CustomTouchableOpacity>
            ) : (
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
              })
            }}
          >
            <CustomImage source={images['image_kyc_circle_tick']} style={styles.TickStyle} />
            <CustomText style={styles.DocTitle}>PAN Successfully Verified</CustomText>
            <Animated.View style={[styles.ArrowContainer, panAnimationStyle]}>
              <CustomImage source={images['image_kyc_arrow_down']} style={styles.ArrowIcon} />
            </Animated.View>
          </CustomTouchableOpacity>
          <Collapsible collapsed={isPanCollapsed}>
            <CustomView style={styles.DocCardStyle}>
              <CustomView style={styles.DocPanCardHeaderStyle}>
                <CustomImage source={images['image_kyc_pan_head']} style={styles.PanStyle} resizeMode={'contain'} />
              </CustomView>
              <CustomView style={styles.DocCardBodyStyle}>
                <CustomView style={styles.Row}>
                  <CustomView style={styles.RowCell}>
                    <CustomText style={styles.NameText}>PAN Number:</CustomText>
                    <CustomText style={styles.ValueText}>{pan.documentNumber}</CustomText>
                  </CustomView>
                  <CustomView style={styles.RowCell}>
                    <CustomText style={styles.NameText}>DOB:</CustomText>
                    <CustomText style={styles.ValueText}>{formatDate(pan.dob, DATE_FORMAT.DD_MMM_YYYY, DATE_FORMAT.YYYY_MM_DD)}</CustomText>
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
            <CustomImage source={images['image_kyc_circle_tick']} style={styles.TickStyle} />
            <CustomText style={styles.DocTitle}>Selfie Successfully Verified</CustomText>
          </CustomView>
        )}
      </CustomView>

      {!(bankDetails?.upiStatus === KycDocStatus.SUCCESS || bankDetails?.bankStatus === KycDocStatus.SUCCESS) && (
        <>
          <CustomImage source={images['image_kyc_bank_icon']} style={styles.BankIconStyle} />
          <CustomText style={styles.BankIconText}>{'Add your bank account details to make unlimited withdrawals.'}</CustomText>
          <CustomView style={styles.BottomAction}>
            <CustomTouchableOpacity
              onPress={() => {
                trackEventCleverTap(TRACK_EVENTS.KYC_SUCCESS_SCREEN_CTA_CLICKED, store?.AuthStore, {
                  button: 'Add Bank',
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
