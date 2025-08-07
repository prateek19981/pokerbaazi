import { getImage } from '@assets'
import { CustomFastText, CustomImage, CustomImageBackground, CustomTouchableOpacity, CustomView, Icon, Text } from '@components'
import BottomSheet from '@gorhom/bottom-sheet'
import { StoreRef, useStores } from '@models'
import { translate } from '@translate'
import {
  addCommasToNumber,
  CaptureShot,
  DATE_FORMAT,
  formatDate,
  generateBranchObjectLink,
  Logger,
  RNShare,
  TRACK_EVENTS,
  trackEventCleverTap
} from '@utils'
import { observer } from 'mobx-react-lite'
import React, { useEffect, useRef, useState } from 'react'
import { StyleSheet, View } from 'react-native'
import Animated, { runOnJS, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { awardsAndCabinetShareCustomMetadata } from '../../screens/trophy-and-cabinets/trophy-and-cabinet-component/cabinet-utils.ts'
import { styles } from './share-trophy-modal.styles'

interface TrophyCabinetModalProps {
  rank?: number
  numberOfParticipants?: number
  tournamentStartDate?: string
  tournamentName?: string
  winnings: number
  trophyImg?: string
  trophyName?: string
}

interface ShareModalProps {
  trophyId?: number
  isUserCabinet?: boolean
}

const TrophyDetails = (props: TrophyCabinetModalProps) => {
  const { rank, tournamentName, numberOfParticipants, tournamentStartDate, winnings, trophyImg } = props

  const boxScale = useSharedValue(0)
  const trophyHeight = useSharedValue(0)
  const touchableOpacityOpacity = useSharedValue(0)

  const trophyStyle = useAnimatedStyle(() => ({
    height: `${trophyHeight.value}%`,
    overflow: 'hidden'
  }))

  const triggerButtonAnimation = () => {
    touchableOpacityOpacity.value = withTiming(1, { duration: 200 })
  }

  useEffect(() => {
    boxScale.value = withTiming(1, { duration: 400 }, () => {
      trophyHeight.value = withTiming(100, { duration: 200 }, () => {
        if (triggerButtonAnimation) {
          runOnJS(triggerButtonAnimation)()
        }
      })
    })
  }, [])

  return (
    <CustomView>
      <CustomView style={styles.TrophyIconContainer}>
        <CustomImage source={getImage('box_back_side')} style={styles.TrophyIconBack} />
        <Animated.Image source={{ uri: trophyImg }} style={[styles.TrophyImage, trophyStyle]} />
        <CustomImage source={getImage('box_front_side')} style={styles.BoxFrontImage} />
      </CustomView>
      <Text numberOfLines={2} style={styles.TournamentName}>
        {tournamentName}
      </Text>
      <CustomView style={styles.WinnerInfoWrapper}>
        <CustomImageBackground source={getImage('brown_border')} style={styles.WonSectionBorderImg}>
          <CustomView style={styles.EntriesContainer}>
            <CustomImage source={getImage('trophy_star')} style={styles.EntriesImage} />
            <CustomView>
              <CustomFastText
                style={styles.EntriesNumber}
              >{`${addCommasToNumber(rank || 0)}/${addCommasToNumber(numberOfParticipants || 0)}`}</CustomFastText>
              <CustomFastText style={styles.EntriesText}>Entries</CustomFastText>
            </CustomView>
            <CustomImage source={getImage('trophy_star')} style={styles.EntriesImage} />
          </CustomView>
          <CustomView style={styles.DateContainer}>
            <CustomImage source={getImage('trophy_calendar')} style={styles.DateImage} />
            <CustomFastText style={styles.DateText}>{formatDate(tournamentStartDate || '', DATE_FORMAT.MMM_DD_YYYY)}</CustomFastText>
          </CustomView>
        </CustomImageBackground>
        <CustomImageBackground source={getImage('trophy_won_bg')} style={styles.WonBackgroundImg}>
          <CustomFastText style={styles.WonText}>{`WON - ₹${addCommasToNumber(winnings || 0)}`}</CustomFastText>
        </CustomImageBackground>
      </CustomView>
    </CustomView>
  )
}

export const ShareTrophyModal = observer((props: ShareModalProps) => {
  const { trophyId, isUserCabinet } = props
  const store = useStores()
  const bottomSheetRef = useRef<BottomSheet>(null)
  const branchLinkRef = useRef('')
  const [isShareModalOpen, setIsShareModalOpen] = useState(false)
  const [isCapturing, setIsCapturing] = useState(false)
  const [tournamentDetails, setTournamentDetails] = useState(null)

  const overlayOpacity = useSharedValue(0)

  const animatedOverlayStyle = useAnimatedStyle(() => ({
    opacity: overlayOpacity.value
  }))

  const onOpen = () => {
    overlayOpacity.value = withTiming(1, { duration: 300 })
  }

  useEffect(() => {
    let isMounted = true
    const fetchDetails = async () => {
      const details = await store?.TrophyCabinetStore.fetchTournamentDetails(trophyId)
      if (isMounted) {
        setTournamentDetails(details)
      }
    }
    fetchDetails()

    return () => {
      isMounted = false
    }
  }, [trophyId, store])

  const imageRef = useRef<View>(null)

  const onClose = () => {
    store?.TrophyCabinetStore.setShouldShowShareModal(false)
    overlayOpacity.value = withTiming(0, { duration: 300 })
    bottomSheetRef.current?.close()
  }

  const message = 'Here’s one of my favorite trophies from my PokerBaazi collection. Check it out \n__LINK__'

  const getBranchData = async (): Promise<void> => {
    if (!branchLinkRef.current) {
      try {
        const branchLinkData = await generateBranchObjectLink(
          'Awards and Trophy Cabinet',
          'Awards and Trophy Cabinet',
          awardsAndCabinetShareCustomMetadata,
          translate('inviteAndEarn.branchShareReferFeature'),
          translate('inviteAndEarn.branchShareReferGenericChannel'),
          translate('inviteAndEarn.branchShareReferCampaign'),
          translate('inviteAndEarn.branchShareReferDesktopUrl')
        )
        if (branchLinkData.url) {
          branchLinkRef.current = branchLinkData.url
        }
      } catch (error) {
        Logger.error('Error generating Branch link', error)
      }
    }
  }

  const captureScreenAndShare = async (): Promise<void> => {
    setIsShareModalOpen(true)
    setIsCapturing(true)
    try {
      const imageUri = await CaptureShot.captureRef(imageRef, {
        format: 'jpg',
        result: 'data-uri',
        quality: 0.8
      })
      await getBranchData()

      const shareMessage = message.replace('__LINK__', branchLinkRef.current || '')

      if (imageUri) {
        const shareOptions = {
          title: 'Trophy',
          message: shareMessage,
          url: imageUri,
          type: 'image/jpeg',
          failOnCancel: false
        }
        const result = await RNShare.open(shareOptions)
        if (result) {
          setIsShareModalOpen(false)
        }
      }
    } catch (error) {
      setIsShareModalOpen(false)
      Logger.error('Trophy Modal Share Error', error)
    } finally {
      setIsCapturing(false)
    }
  }

  const onPressShare = () => {
    trackEventCleverTap(TRACK_EVENTS.TROPHY_CABINET_SHARED, StoreRef.store?.AuthStore, { trophy_name: tournamentDetails?.trophyName, amount: tournamentDetails?.winnings, rank: tournamentDetails?.rank, cabinet: false, trophy: true})
    setIsShareModalOpen(true)
    setTimeout(captureScreenAndShare, 200)
  }

  return store?.TrophyCabinetStore.showShareModal && store?.AppStaticConfigStore?.trophyCabinetConfig?.enabled
    ? (
      <Animated.View style={[StyleSheet.absoluteFillObject, styles.ShadowView, animatedOverlayStyle]}>
        <BottomSheet
          ref={bottomSheetRef}
          backgroundStyle={styles.ContainerBackground}
          handleIndicatorStyle={styles.HandleIndicatorStyle}
          enablePanDownToClose={true}
          enableDynamicSizing={false}
          snapPoints={['100%']}
          onClose={onClose}
          onAnimate={(fromIndex, toIndex) => {
            if (toIndex === -1) {
              onClose()
            } else {
              onOpen()
            }
          }}
        >
          <CustomTouchableOpacity onPress={onClose} style={styles.AbsoluteBackdrop} />
          <View ref={imageRef} style={styles.Container}>
            <CustomImageBackground source={getImage('trophy_share_background')} resizeMode="stretch" style={styles.BackgroundImage}>
              {isShareModalOpen ? <View style={styles.ScreenCapture} /> : null}
              <TrophyDetails {...tournamentDetails} />
              {!isShareModalOpen && isUserCabinet
                ? (
                  <CustomTouchableOpacity style={styles.Button} onPress={onPressShare}>
                    <Icon name="line-share" size={24} />
                    <Text style={styles.Title}>Share</Text>
                  </CustomTouchableOpacity>
                )
                : <View style={styles.BlankBottom}/>}
            </CustomImageBackground>
          </View>
        </BottomSheet>
      </Animated.View>
    )
    : null
})
