import { getAvatarIcon } from '@assets'
import { CustomView, CustomImageBackground, CustomPressable, Icon, CustomImage, IconAvatar, CustomFastText, Button } from '@components'
import { ACTIVE_AVATAR } from '@constants'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { addCommasToNumber, convertNumberToCommasKLC, fixedToDecimal } from '@services'
import { translate } from '@translate'
import { generateBranchObjectLink, trackEventCleverTap, CaptureShot, Device, REDIRECTION_TYPE } from '@utils'
import { TRACK_EVENTS } from '../../../Events/events'
import { styles } from '../winners-carousel.styles'
import React, { useRef } from 'react'
import RNShare from 'react-native-share'
import { winnersConfig } from '../../../Config/winners-config'

const referShareCustomMetadata = {
  redirection_type: REDIRECTION_TYPE.SCREEN,
  redirection_url: 'Winners'
}

interface CarouselCardProps {
  userId: string
  name: string
  avatarImage: number
  profileImage?: string
  username: string
  state: string
  city: string
  amount: number
  tournamentId?: number
  cardNumber: number
  hideButtons: boolean
  setIsShareModalOpen: FunctionType
}

export const WinnerCard = ({
  name,
  amount,
  city,
  state,
  userId,
  username,
  tournamentId,
  cardNumber,
  hideButtons,
  avatarImage,
  profileImage,
  setIsShareModalOpen
}: CarouselCardProps): React.JSX.Element => {
  const navigation = useNavigation()
  const store = useStores()
  const branchLinkRef = useRef('')

  const {
    WinnerScreen: {
      carousel: {
        cardBackgroundImage,
        avatar,
        dividerImage,
        winningAmountContainerBackground,
        winningAmountTextColor,
        actionButtons: { primaryCTA, secondaryCTA },
        share
      },
      tournamentTitle
    }
  } = winnersConfig

  const getBranchData = async (): Promise<void> => {
    if (!branchLinkRef.current) {
      const branchLinkData = await generateBranchObjectLink(
        tournamentTitle,
        tournamentTitle,
        referShareCustomMetadata,
        translate('inviteAndEarn.branchShareReferFeature'),
        translate('inviteAndEarn.branchShareReferGenericChannel'),
        translate('inviteAndEarn.branchShareReferCampaign'),
        translate('inviteAndEarn.branchShareReferDesktopUrl')
      )
      if (branchLinkData.url) {
        branchLinkRef.current = branchLinkData.url
      }
    }
  }

  const onPressFinalTable = (): void => {
    trackEventCleverTap(TRACK_EVENTS.FINAL_TABLE_CLICKED, store.AuthStore, {
      cardNumber,
      action: 'final_table'
    })
    navigation.navigate('WinnersFinalTable', { tournamentId })
  }

  const onPressViewProfile = (): void => {
    trackEventCleverTap(TRACK_EVENTS.WINNER_CARD_CLICKED, store.AuthStore, {
      cardNumber,
      action: 'view_profile'
    })
    navigation.navigate('DrawerMyCareer', {
      activeTab: 3,
      userId,
      userName: username,
      from: 'WinnerCarousal'
    })
  }

  const captureScreenAndShare = async (): Promise<void> => {
    try {
      const imageUri = await CaptureShot.captureScreen({
        format: 'jpg',
        result: 'data-uri',
        quality: 0.8
      })

      if (imageUri) {
        await getBranchData()
        const options: {
          title: string
          subject: string
          url: string
          type: string
          failOnCancel: boolean
          message?: string
          filename?: string
        } = {
          title: tournamentTitle,
          subject: tournamentTitle,
          url: imageUri,
          type: 'image/jpeg',
          failOnCancel: true
        }

        const messageText = share.shareMessage
          .replace('__NAME__', name || username)
          .replace('__AMOUNT__', `${addCommasToNumber(fixedToDecimal(amount, 0, true, true))}`)

        if (Device.isAndroid) {
          options.filename = `${share.screenshotName}-${tournamentId}`
        }
        options.message = branchLinkRef.current
          ? messageText.replace('__LINK__', branchLinkRef.current)
          : messageText.replace('__LINK__', '')

        const result = await RNShare.open(options)
        if (result) {
          setIsShareModalOpen(false)
        }
      }
    } catch {
      setIsShareModalOpen(false)
    }
  }

  const onPressShare = (): void => {
    setIsShareModalOpen(true)
    trackEventCleverTap(TRACK_EVENTS.SHARE_CLICKED, store.AuthStore, {
      cardNumber,
      action: 'share'
    })
    setTimeout(captureScreenAndShare, 200)
  }

  return (
    <CustomView style={[styles.CarouselCard, hideButtons && styles.CarouselCardHideButton]}>
      <CustomImageBackground resizeMode="stretch" style={styles.CardBackground} source={{ uri: cardBackgroundImage }}>
        {!hideButtons && (
          <CustomPressable
            onPress={onPressShare}
            style={[styles.ShareButton, { backgroundColor: share.iconbackgroundColor }]}
            hitSlop={styles.ShareHitSlop}
          >
            <Icon name={share.icon} size={20} color={share.iconColor} />
          </CustomPressable>
        )}
        <CustomView style={[styles.AvatarOuterRing, { borderColor: avatar.borderColor }]}>
          <CustomView style={styles.AvatarInnerRing}>
            {profileImage
              ? (
                <CustomImage source={{ uri: profileImage }} style={styles.ProfilePicture} />
              )
              : (
                <IconAvatar icon={getAvatarIcon(avatarImage)} activeAvatar={ACTIVE_AVATAR.INTERNAL} style={styles.ProfilePicture} />
              )}
          </CustomView>
        </CustomView>

        <CustomView style={styles.Content}>
          <CustomFastText style={[styles.FullName, { color: avatar.titleColor }]}>{name}</CustomFastText>
          <CustomFastText style={[styles.Username, { color: avatar.subtitleColor }]}>{username}</CustomFastText>
          <CustomImage style={styles.Divider} source={{ uri: dividerImage }} />
          <CustomView style={styles.AddressContainer}>
            <Icon name={avatar.addressIcon} size={16} color={avatar.addressTextColor} />
            {!!city && (
              <CustomFastText style={[styles.Address, { color: avatar.addressTextColor }]}>{`${city}${state && ','}`}</CustomFastText>
            )}
            {!!state && <CustomFastText style={[styles.Address, { color: avatar.addressTextColor }]}>{state}</CustomFastText>}
          </CustomView>
        </CustomView>
        <CustomImageBackground resizeMode="contain" style={styles.AmountContainer} source={{ uri: winningAmountContainerBackground }}>
          <CustomFastText style={[styles.WinText, { color: winningAmountTextColor }]}>
            {`WON - ${translate('common.rupee')}`}
          </CustomFastText>
          <CustomFastText style={[styles.WinText, styles.Amount, { color: winningAmountTextColor }]}>
            {convertNumberToCommasKLC(amount, false, true, true)}
          </CustomFastText>
        </CustomImageBackground>
        {!hideButtons && (
          <CustomView style={styles.ButtonContainer}>
            <Button
              onPress={onPressViewProfile}
              buttonStyle={[styles.Button, { backgroundColor: primaryCTA.backgroundColor, borderColor: primaryCTA.textColor }]}
              title={primaryCTA.text}
              titleStyle={[styles.ButtonTitle, { color: primaryCTA.textColor }]}
            />
            <Button
              onPress={onPressFinalTable}
              buttonStyle={[
                styles.Button,
                styles.TableButton,
                { backgroundColor: secondaryCTA.backgroundColor, borderColor: secondaryCTA.backgroundColor }
              ]}
              title={secondaryCTA.text}
              titleStyle={[styles.ButtonTitle, { color: secondaryCTA.textColor }]}
            />
          </CustomView>
        )}
      </CustomImageBackground>
    </CustomView>
  )
}
