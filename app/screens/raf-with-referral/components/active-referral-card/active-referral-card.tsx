import React, { memo } from 'react'
import { translate } from '@translate'
import {
  CustomFastText,
  CustomImage,
  CustomPressable,
  CustomView,
  DoubleDeckerCard,
  TooltipWithBottomsheet,
  BottomSheetDialogProps
} from '@components'
import {
  DATE_FORMAT,
  Device,
  convertNumberToCommasKLC,
  getFormattedDate,
  images,
  cooldownDaysCalculator,
  trackEventCleverTap,
  TRACK_EVENTS,
  Logger,
  formatDate
} from '@utils'
import { request, PERMISSIONS, RESULTS, openSettings } from 'react-native-permissions'
import Contacts from 'react-native-contacts'
import { Crypto } from '@services'
import { colors } from '@theme'
import { PERMISSION_DIALOG_ID, RAF_PLOTLINE_TEST_ID, RAF_PUBLIC_KEY, SHARE_FROM } from '@constants'
import { getImage } from '@assets'
import { useStores } from '@models'
import { ActiveReferralCardProps } from '../../../refer-a-friend/refer-a-friend.props'
import { base64WhatsappReferralCard } from '../../../refer-a-friend/assets'
import { useShare } from '../../../refer-a-friend/hooks'
import { styles } from './active-referral-card.styles'
import { CustomDashed } from '../custom-dashed'
import { PrivateBanner } from '../private-banner'
import { observer } from 'mobx-react-lite'

Crypto.globalBufferOverride()

const PermissionSheetChildren = memo(() => (
  <CustomView style={styles.PermissionContainer}>
    <CustomImage style={styles.PermissionImage} source={images.image_contacts} contentFit={'contain'} />
    <CustomFastText style={styles.PermissionTitle}>{translate('referAndEarn.accessToContacts')}</CustomFastText>
    <CustomFastText style={styles.PermissionDescription}>{translate('referAndEarn.accessToContactsDesc')}</CustomFastText>
  </CustomView>
))

export const ActiveReferralCard: React.FC<ActiveReferralCardProps> = observer((props) => {
  const { activeReferralItem, isPrivateBannerVisible, index, extraBottomPadding } = props
  const store = useStores()
  const { info = {} } = store.AppStaticConfigStore?.rafConfig || {}
  const {
    isReferrer,
    isReferree,
    permissionAskedOnce,
    permissionSheetShownEarlier,
    lastSessionPermissionStatus,
    // methods
    setPermissionAskedOnce,
    setPermissionSheetShownEarlier,
    setLastSessionPermissionStatus
  } = store?.ReferralStore || {}
  const {
    userName,
    signUpDate,
    lastActive,
    weeklyEarnings,
    totalEarnings,
    inactivityReason,
    encryptedNumber = ''
  } = activeReferralItem || {}

  const rupeeSymbol = translate('common.rupee')
  const { onWhatsAppShare, onShare, isWhatsappInstalled } = useShare()
  const lastActiveDiffInDays = Math.abs(cooldownDaysCalculator(formatDate(new Date(lastActive), DATE_FORMAT.YYYY_MM_DD)))
  const isLastActiveToday = lastActiveDiffInDays === 0
  const lastActiveNotTodayText = lastActiveDiffInDays + translate(lastActiveDiffInDays > 1 ? 'referAndEarn.daysAgo' : 'referAndEarn.dayAgo')
  const signUpText = `${translate('referAndEarn.signupDate')}${getFormattedDate(signUpDate, DATE_FORMAT.MMM_DD_YYYY)}`
  const weeklyEarningsText = weeklyEarnings
    ? rupeeSymbol + convertNumberToCommasKLC(weeklyEarnings, true, true, true, false, true)
    : translate('referAndEarn.na')
  const totalEarningsText = rupeeSymbol + convertNumberToCommasKLC(totalEarnings, true, true, true, false, true)
  const referMessage = translate('inviteAndEarn.referRAFCardMessage')
  const customStyle = extraBottomPadding ? styles.ActiveCardCustomPaddingStyle : styles.ActiveCardCustomStyle

  const shareToWhatsapp = (numberWithCode?: string) => {
    const formattedNumber = numberWithCode ? numberWithCode.replace('+', '') : null
    try {
      Logger.log(formattedNumber ? '[RAF]: called with number' : '[RAF]: called without number')
      onWhatsAppShare(store, referMessage, base64WhatsappReferralCard, formattedNumber || null)
      const eventParams = {
        isReferree,
        isReferrer,
        screenName: store.NavigationState.currentRouteName || '',
        mode: 'whatsapp'
      }
      trackEventCleverTap(TRACK_EVENTS.RAF_REMIND_BUTTON, store.AuthStore, eventParams, true, true)
    } catch (error) {
      Logger.log('[RAF]: on press whatsapp remind error', JSON.stringify(error))
    }
  }

  const loadContacts = async () => {
    const allNumbers: string[] = []
    try {
      const contacts = await Contacts.getAll()
      for (const contact of contacts) {
        for (const phoneNumbers of contact.phoneNumbers) {
          // Note: can contain ' ',(), +91
          const realNumber = phoneNumbers?.number
            ?.split('')
            ?.reduce((prev, next) => ('+1234567890'.includes(next) ? prev + next : prev), '')
            ?.replace('+91', '')

          allNumbers.push(realNumber)
        }
      }
    } catch (err) {
      Logger.log('[RAF]: error in loadContacts', JSON.stringify(err))
    }
    return allNumbers
  }

  const onPermissionGranted = async () => {
    const parsedNumber = Crypto.decryptData(RAF_PUBLIC_KEY, encryptedNumber)
    if (parsedNumber) {
      Logger.log('parsed Number:', parsedNumber)
      const allNumbers = await loadContacts()
      const queryNumber = parsedNumber.replace('+91', '')
      if (allNumbers.includes(queryNumber)) {
        Logger.log('[RAF]: sharing in chat view whatsapp , query number found in all numbers.')
        shareToWhatsapp(parsedNumber)
      } else {
        Logger.log('[RAF]: sharing in generic whatsapp flow, all contacts dont match query number.')
        shareToWhatsapp()
      }
    } else {
      Logger.log('[RAF]: sharing in generic whatsapp flow, decrypted number is empty')
      shareToWhatsapp()
    }
  }

  const openContactPermissionSheet = () => {
    const onSkip = () => {
      store.ToasterStore.removeBottomSheetDialog(PERMISSION_DIALOG_ID)
      Logger.log('[RAF]: sharing in generic whatsapp flow, user skipped goto setting to enable permission')
      shareToWhatsapp()
    }

    const onOpenSettings = () => {
      Logger.log('[RAF]: going to settings')
      store.ToasterStore.removeBottomSheetDialog(PERMISSION_DIALOG_ID)
      openSettings().catch(() => Logger.log('[RAF]: cannot open settings'))
    }

    const data: BottomSheetDialogProps = {
      id: PERMISSION_DIALOG_ID,
      children: null,
      enableDynamicSizing: true,
      CustomContent: PermissionSheetChildren,
      footerButtons: [
        {
          text: 'Skip',
          buttonStyle: styles.DontAllowButton,
          onPress: onSkip,
          textStyle: styles.DontAllowText
        },
        {
          text: 'Go to Settings',
          buttonStyle: styles.AllowButton,
          onPress: onOpenSettings
        }
      ]
    }

    store.ToasterStore.showBottomSheetDialog(data, { translate: false })
  }

  const onPermissionDenied = () => {
    Logger.log('[RAF]: sharing in generic whatsapp flow, permission declined, last permission not BLOCKED, current permission BLOCKED')
    shareToWhatsapp()
  }

  const onPermissionBlocked = () => {
    if (permissionAskedOnce) {
      if (!permissionSheetShownEarlier) {
        setPermissionSheetShownEarlier(true)
        openContactPermissionSheet()
      } else {
        Logger.log('[RAF]: sharing in generic whatsapp flow, permission declined, permission sheet shown earlier')
        shareToWhatsapp()
      }
    } else {
      Logger.log('[RAF]: sharing in generic whatsapp flow, permission declined, user first time asked permissions')
      shareToWhatsapp()
    }
  }

  const requestContactsPermission = async () => {
    try {
      const permission = Device.isIOS ? PERMISSIONS.IOS.CONTACTS : PERMISSIONS.ANDROID.READ_CONTACTS
      const granted = await request(permission)

      // setting persisted permission flag. this is needed for showing navigate to setting bottomsheet on second time.
      setPermissionAskedOnce(true)
      if (Device.isAndroid) {
        setLastSessionPermissionStatus(granted) // track last permission status on android.
      }

      const isPermissionGranted = Boolean(granted === RESULTS.GRANTED)

      const eventParams = { contact_permission: isPermissionGranted, exact_status: granted }
      trackEventCleverTap(TRACK_EVENTS.RAF_CONTACTS_PERMISSION_STATUS, store.AuthStore, eventParams)

      if (isPermissionGranted) {
        await onPermissionGranted()
      } else if (Device.isAndroid && granted === RESULTS.BLOCKED && lastSessionPermissionStatus !== RESULTS.BLOCKED) {
        // this block is meant for android edgecases around, permssions.
        // on android if user denies permission once, the result is 'denied', but if user denies permission again it is 'blocked'.
        onPermissionDenied()
      } else {
        onPermissionBlocked()
      }
    } catch (err) {
      Logger.log('[RAF]: error in pemission module, requestContactsPermission', JSON.stringify(err))
      shareToWhatsapp()
    }
  }

  const handleWhatsappShare = () => {
    if (encryptedNumber) {
      requestContactsPermission()
    } else {
      Logger.log('[RAF]: sharing in generic whatsapp flow, empty encrypted number.')
      shareToWhatsapp()
    }
  }

  const onPressShare = () => {
    try {
      onShare(store, referMessage, true, SHARE_FROM.CARD)
      const eventParams = {
        isReferree,
        isReferrer,
        screenName: store.NavigationState.currentRouteName || '',
        mode: 'more'
      }
      trackEventCleverTap(TRACK_EVENTS.RAF_REMIND_BUTTON, store.AuthStore, eventParams, true, true)
    } catch (error) {
      Logger.log('[RAF] on press share remind error', JSON.stringify(error))
    }
  }

  const onPressRemind = () => {
    if (isWhatsappInstalled) {
      handleWhatsappShare()
    } else {
      Logger.log('[RAF]: sharing in generic share flow, whatsapp is not installed in the device.')
      onPressShare()
    }
  }

  const DeckerHeader = () => (
    <CustomView style={styles.ActiveCardTopContainer}>
      <CustomView style={styles.LastActiveTimeContainer}>
        <CustomImage source={images.image_clock_icon} height={8} width={8} style={styles.ClockImage} />
        <CustomFastText style={styles.LastActiveTimeStyle}>{translate('referAndEarn.lastActive')}</CustomFastText>
        {isLastActiveToday
          ? (
            <CustomFastText style={styles.LastActiveGreenValue}>{translate('referAndEarn.today')}</CustomFastText>
          )
          : (
            <CustomFastText style={styles.LastActiveRedValue}>{lastActiveNotTodayText}</CustomFastText>
          )}
      </CustomView>
    </CustomView>
  )

  const DeckerChildren = () => (
    <>
      <CustomView style={styles.NameAndRewardValueContainer}>
        <CustomFastText style={styles.Name}>{userName}</CustomFastText>
        <CustomFastText testID={`${RAF_PLOTLINE_TEST_ID.ACTIVE_CARD_CURRENT_EARNING}${index}`} style={styles.WeeklyRewardValue}>
          {weeklyEarningsText}
        </CustomFastText>
      </CustomView>
      <CustomView style={styles.SignupAndRewardTextContainer}>
        <CustomFastText style={styles.SignUpDate}>{signUpText}</CustomFastText>
        <CustomFastText style={styles.WeeklyRewardText}>{translate('referAndEarn.weeklyRewards')}</CustomFastText>
      </CustomView>
      <CustomView style={styles.DashInDoubleDecker}>
        <CustomDashed bgColor={colors.palette.greyD3D} width={Device.windowWidth - 64} />
      </CustomView>
      <CustomView style={styles.BottomContainer}>
        <CustomView testID={`${RAF_PLOTLINE_TEST_ID.ACTIVE_CARD_EARNING}${index}`} style={styles.TotalEarningDetailsContainer}>
          <CustomImage source={images.image_cash_icon} height={28} width={28} />
          <CustomView style={styles.TotalEarningContainer}>
            <CustomFastText style={styles.TotalEarningValue}>{totalEarningsText}</CustomFastText>
            <CustomView style={styles.TotalEarningTextContainer}>
              <CustomFastText style={styles.TotalEarningText}>{translate('referAndEarn.cardTotalEarnings')}</CustomFastText>
              <TooltipWithBottomsheet
                header={info?.activeCardTotalEarning?.title}
                message={info?.activeCardTotalEarning?.description}
                imageSource={getImage('image_raf_info_banner')}
                iconColor={colors.palette.grey9A}
              />
            </CustomView>
          </CustomView>
        </CustomView>
        <CustomPressable style={styles.ShareContainer} onPress={onPressShare}>
          <CustomImage source={images.image_blue_share} height={16} width={16} />
        </CustomPressable>
        <CustomPressable
          testID={`${RAF_PLOTLINE_TEST_ID.ACTIVE_CARD_REMIND}${index}`}
          style={styles.RemindContainer}
          onPress={onPressRemind}
        >
          <CustomImage source={images.image_whatsapp} height={16} width={16} />
          <CustomFastText style={styles.RemindText}>{translate('referAndEarn.remind')}</CustomFastText>
        </CustomPressable>
      </CustomView>
      {!!inactivityReason && (
        <CustomView style={styles.InactivityReasonContainer}>
          <CustomFastText style={styles.InactivityReasonText}>{`${inactivityReason}`}</CustomFastText>
        </CustomView>
      )}
    </>
  )

  return (
    <>
      <DoubleDeckerCard
        testId={`${RAF_PLOTLINE_TEST_ID.ACTIVE_CARD}${index}`}
        mainInfoComponent={<DeckerChildren />}
        topContainerComponent={<DeckerHeader />}
        customStyles={customStyle}
      />
      {!!isPrivateBannerVisible && <PrivateBanner />}
    </>
  )
})
