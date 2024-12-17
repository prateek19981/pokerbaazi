import { fixedToDecimal } from '@utils'
import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import Reanimated, { Extrapolation, interpolate, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { useNavigation } from '@react-navigation/native'

import { getAvatarIcon } from '@assets'
import {
  Button,
  CustomFastText,
  CustomImage,
  CustomImageBackground,
  CustomPressable,
  CustomText,
  CustomView,
  Icon,
  IconAvatar,
  ReanimatedCarousel
} from '@components'
import { ACTIVE_AVATAR } from '@constants'
import { RootStore, useStores } from '@models'
import { colors } from '@theme'
import { translate } from '@translate'
import {
  addCommasToNumber,
  CaptureShot,
  Device,
  generateBranchObjectLink,
  images,
  REDIRECTION_TYPE,
  RNShare,
  TRACK_EVENTS,
  trackEventCleverTap
} from '@utils'

import { styles } from './winners-carousel.styles'
import { StyleProp, ViewStyle } from 'react-native'
import { Winner } from '../../tournament-winners'

interface PaginationProps {
  section: Array<Winner>
}

interface PaginationRefHandle {
  setActiveIndex: (index: number) => void
  currentActiveIndex?: number
}

interface CarouselCardProps {
  userId: string
  name: string
  image: string
  avatarImage: number
  profileImage?: string
  username: string
  state: string
  city: string
  amount: number
  tournamentId?: number
  isLastItem: boolean
  cardNumber: number
  hideButtons: boolean
  setIsShareModalOpen: FunctionType
}

const Pagination = forwardRef((props: PaginationProps, ref) => {
  const { section } = props
  const totalPages = section.length
  const [activeIndex, setActiveIndex] = useState(0)

  useImperativeHandle(ref, () => ({
    setActiveIndex
  }))

  const getVisibleIndices = (): number[] => {
    if (totalPages <= 5) return Array.from({ length: totalPages }, (_, i) => i)
    if (activeIndex < 2) return [0, 1, 2, 3, 4]
    if (activeIndex >= totalPages - 2) return Array.from({ length: 5 }, (_, i) => totalPages - 5 + i)
    return Array.from({ length: 5 }, (_, i) => activeIndex - 2 + i)
  }

  const getDotStyle = (index: number): StyleProp<ViewStyle> => {
    const distance = Math.abs(activeIndex - index)
    if (distance === 0) return styles.ActiveDot
    if (distance === 1) return styles.NeighbourDot
    return styles.FarDot
  }

  const visibleIndices = getVisibleIndices()

  return (
    <CustomView style={styles.PaginationContainer}>
      {visibleIndices.map((index) => (
        <CustomView key={index} style={getDotStyle(index)}>
          {activeIndex === index && <CustomText style={styles.ActiveText}>{`${index + 1}/${totalPages}`}</CustomText>}
        </CustomView>
      ))}
    </CustomView>
  )
})

const shareMessage = '__NAME__ just won Rs.__AMOUNT__ in India\'s Biggest Tournament Series - The Indian Poker Masters 60CR GTD on PokerBaazi🎉\nDownload the app and join the action! __LINK__'
const referShareCustomMetadata = {
  redirection_type: REDIRECTION_TYPE.SCREEN,
  redirection_url: 'TournamentWinners'
}

const CarouselCard = ({
  name,
  amount,
  city,
  state,
  userId,
  username,
  isLastItem,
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

  const getBranchData = async (): Promise<void> => {
    if (!branchLinkRef.current) {
      const branchLinkData = await generateBranchObjectLink(
        'IPM Winners 2024',
        'IPM Winners 2024',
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
    if (!isLastItem) {
      trackEventCleverTap(TRACK_EVENTS.IPM_WINNER_CARD_CLICKED, store.AuthStore, {
        cardNumber,
        action: 'final_table'
      })
      navigation.navigate('TournamentWinnersFinalTable', { tournamentId })
    }
  }

  const onPressViewProfile = (): void => {
    if (!isLastItem) {
      trackEventCleverTap(TRACK_EVENTS.IPM_WINNER_CARD_CLICKED, store.AuthStore, {
        cardNumber,
        action: 'view_profile'
      })
      navigation.navigate('DrawerMyCareer', { activeTab: 3, userId: userId, userName: username, from: 'WinnerCarousal' })
    }
  }

  const onPressViewAllEvent = (): void => {
    if (isLastItem) {
      trackEventCleverTap(TRACK_EVENTS.IPM_WINNER_CARD_CLICKED, store.AuthStore, {
        cardNumber,
        action: 'view_all_events'
      })
      navigation.navigate('TournamentWinnersAllEvents')
    }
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
          title: 'IPM 2024',
          subject: 'IPM 2024',
          url: imageUri,
          type: 'image/jpeg',
          failOnCancel: false
        }

        const message = shareMessage
          .replace('__NAME__', name)
          .replace('__AMOUNT__', `${addCommasToNumber(fixedToDecimal(amount, 0, true, true))}`)
        if (Device.isAndroid) {
          options.filename = `ipm-2024-${tournamentId}`
        }
        options.message = branchLinkRef.current ? message.replace('__LINK__', branchLinkRef.current) : message.replace('__LINK__', '')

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
    trackEventCleverTap(TRACK_EVENTS.IPM_WINNER_CARD_CLICKED, store.AuthStore, {
      cardNumber,
      action: 'share'
    })
    // To allow state update and render cycle to complete before Share
    setTimeout(captureScreenAndShare, 200)
  }

  return (
    <CustomView style={[styles.CarouselCard, hideButtons && styles.CarouselCardHideButton]}>
      <CustomImageBackground resizeMode={'stretch'} style={styles.CardBackground} source={images.image_winner_card_bg}>
        {!isLastItem && !hideButtons && (
          <CustomPressable onPress={onPressShare} style={styles.ShareButton} hitSlop={styles.ShareHitSlop}>
            <CustomImage source={images.image_profile_share} style={styles.ShareButtonImage} />
          </CustomPressable>
        )}
        {isLastItem
          ? (
            <CustomView style={styles.LastItemAvatar}>
              <CustomImage source={images.image_profile_last_item} style={styles.LastItemAvatarImage} />
            </CustomView>
          )
          : (
            <CustomView style={styles.AvatarOuterRing}>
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
          )}

        <CustomView style={styles.Content}>
          {isLastItem
            ? (
              <CustomImage source={images.image_last_card_data} style={styles.LastCardDataImage} />
            )
            : (
              <>
                <CustomFastText style={styles.FullName}>{name}</CustomFastText>
                <CustomFastText style={styles.Username}>{username}</CustomFastText>
                <CustomImage style={styles.Divider} source={images.image_gradient_divider} />
                <CustomView style={styles.AddressContainer}>
                  <Icon name={'location-icon'} size={16} color={colors.palette.white} />
                  {!!city && <CustomFastText style={styles.Address}>{`${city}${state && ','}`}</CustomFastText>}
                  {!!state && <CustomFastText style={styles.Address}>{state}</CustomFastText>}
                </CustomView>
              </>
            )}
        </CustomView>

        {!isLastItem && (
          <CustomImageBackground resizeMode={'contain'} style={styles.AmountContainer} source={images.image_amount_background}>
            <CustomFastText style={styles.WinText}>{`WON - ${translate('common.rupee')}`}</CustomFastText>
            <CustomFastText style={[styles.WinText, styles.Amount]}>
              {addCommasToNumber(fixedToDecimal(amount, 0, true, true))}
            </CustomFastText>
          </CustomImageBackground>
        )}
        {isLastItem
          ? (
            <CustomPressable onPress={onPressViewAllEvent} style={styles.ViewAllEventButton}>
              <CustomFastText style={styles.ViewAllEventButtonText}>View All Events</CustomFastText>
            </CustomPressable>
          )
          : (
            <>
              {!hideButtons && (
                <CustomView style={styles.ButtonContainer}>
                  <Button onPress={onPressViewProfile} buttonStyle={styles.Button} title={'View Profile'} titleStyle={styles.ButtonTitle} />
                  <Button
                    onPress={onPressFinalTable}
                    buttonStyle={[styles.Button, styles.TableButton]}
                    title={'Final Table'}
                    titleStyle={[styles.ButtonTitle, styles.TableButtonTitle]}
                  />
                </CustomView>
              )}
            </>
          )}
      </CustomImageBackground>
    </CustomView>
  )
}

export const WinnersCarousel = ({
  winners,
  setIsFirstItem,
  setIsLastItemVisible,
  setCurrentTournamentName,
  hideButtons,
  setIsShareModalOpen,
  storeData
}: {
  winners: Array<Winner>
  setIsFirstItem: (val: boolean) => void
  setIsLastItemVisible: (value: boolean) => void
  setCurrentTournamentName: (value: string) => void
  hideButtons: boolean
  setIsShareModalOpen: (value: boolean) => void
  storeData: RootStore
}): React.JSX.Element => {
  const timeoutRef = useRef<Timeout>(null)
  const scrollY = useSharedValue(0, true)
  const width = Device.screenWidth
  const carouselHeight = hideButtons ? 340 : 370
  const paginationRef = useRef<PaginationRefHandle | null>(null)
  const [lastHandledIndex, setLastHandledIndex] = useState<number | null>(null)
  const lastHandledIndexRef = useRef(lastHandledIndex)
  const lastIndexRef = useRef<number | null>(null)

  const carouselContainerStyle = useAnimatedStyle(() => {
    const translateY = interpolate(
      scrollY.value,
      [-carouselHeight, 0, carouselHeight],
      [-carouselHeight, 0, carouselHeight],
      Extrapolation.CLAMP
    )
    const translateX = interpolate(scrollY.value, [-carouselHeight, 0, carouselHeight], [-20, 0, 20])
    return {
      transform: [{ translateY }, { translateX }],
      height: carouselHeight,
      marginBottom: 20
    }
  }, [carouselHeight])

  const carousalConfig = {
    parallaxScrollingOffset: hideButtons ? 20 : 50,
    parallaxScrollingScale: 1,
    parallaxAdjacentItemScale: 0.9
  }

  const onProgressChange = useCallback(
    (_: number, absoluteProgress: number) => {
      const newActiveIndex = Math.round(absoluteProgress) % winners.length
      if (newActiveIndex !== lastHandledIndexRef.current) {
        const isFirstItem = newActiveIndex === 0
        const isLastItemVisible = newActiveIndex === winners.length - 1
        setIsFirstItem(isFirstItem)
        setIsLastItemVisible(isLastItemVisible)

        if (lastIndexRef.current !== null) {
          trackEventCleverTap(TRACK_EVENTS.IPM_WINNER_CARD_SWIPED, storeData.AuthStore, { CardNumber: lastIndexRef.current + 1 })
        }

        if (newActiveIndex !== paginationRef.current?.currentActiveIndex) {
          paginationRef.current?.setActiveIndex(newActiveIndex)
          setCurrentTournamentName(winners[newActiveIndex]?.tournamentName)
        }

        lastIndexRef.current = newActiveIndex
        lastHandledIndexRef.current = newActiveIndex
        setLastHandledIndex(newActiveIndex)
      }
    },
    [winners]
  )

  useEffect(() => (): void => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }
  }, [])

  const renderItem = ({ item, index }: { item: Winner; index: number }): React.JSX.Element => {
    const isLastItem = index === winners?.length - 1
    return (
      <CarouselCard
        name={item.name}
        amount={item.amount}
        avatarImage={item.avatarImage}
        city={item.city}
        image={item.profileImage}
        state={item.state}
        userId={item.userId}
        username={item.username}
        tournamentId={item.tournamentId}
        isLastItem={isLastItem}
        cardNumber={index + 1}
        hideButtons={hideButtons}
        setIsShareModalOpen={setIsShareModalOpen}
        profileImage={item.profileImage}
      />
    )
  }
  return (
    <>
      <Reanimated.View style={[styles.Carousel, carouselContainerStyle]}>
        {
          <ReanimatedCarousel
            height={carouselHeight}
            loop={false}
            width={width}
            autoPlay={false}
            enabled={!hideButtons}
            data={winners}
            renderItem={renderItem}
            vertical={false}
            mode={'parallax'}
            modeConfig={carousalConfig}
            panGestureHandlerProps={{ activeOffsetX: [-10, 10], activeOffsetY: [-1000000, 1000000] }}
            onProgressChange={onProgressChange}
          />
        }
      </Reanimated.View>
      {!hideButtons && <Pagination ref={paginationRef} section={winners} />}
    </>
  )
}
