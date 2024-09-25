import { Logger } from '@baazi-games/rn-services-logger'
import { convertNumberToCommasKLC } from '@utils'
import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState, useMemo } from 'react'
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
import { useStores } from '@models'
import { colors } from '@theme'
import { translate } from '@translate'
import {
  CaptureShot,
  Device,
  generateBranchObjectLink,
  images,
  REDIRECTION_TYPE,
  RNShare,
  TRACK_EVENTS,
  trackEventCleverTap
} from '@utils'

import { styles } from './goat-carousel.styles'

interface PaginationProps {
  section: Array<any>
}

interface CarouselCardProps {
  userId: string
  name: string
  image: number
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
  summaryCard: {
    millionaires: number
    lakhPatis: number
    itmPlayer: number
    moneyFromSatty: number
  }
}

const Pagination = forwardRef((props: PaginationProps, ref) => {
  const { section } = props
  const totalPages = section.length
  const [activeIndex, setActiveIndex] = useState(0)

  useImperativeHandle(ref, () => ({
    setActiveIndex
  }))

  const getVisibleIndices = () => {
    if (totalPages <= 5) return Array.from({ length: totalPages }, (_, i) => i)
    if (activeIndex < 2) return [0, 1, 2, 3, 4]
    if (activeIndex >= totalPages - 2) return Array.from({ length: 5 }, (_, i) => totalPages - 5 + i)
    return Array.from({ length: 5 }, (_, i) => activeIndex - 2 + i)
  }

  const getDotStyle = (index: number) => {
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

const shareMessage = '__NAME__ just won ₹__AMOUNT__ in the India\'s Biggest Poker tournament G.O.A.T with 25 CR GTD on PokerBaazi🎉\nTake a look at the full winners list here:\n__LINK__'
const referShareCustomMetadata = {
  redirection_type: REDIRECTION_TYPE.SCREEN,
  redirection_url: 'GoatWinners'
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
  setIsShareModalOpen,
  summaryCard
}: CarouselCardProps) => {
  const navigation = useNavigation()
  const store = useStores()
  const branchLinkRef = useRef('')

  const getBranchData = async () => {
    if (!branchLinkRef.current) {
      const branchLinkData = await generateBranchObjectLink(
        'Goat Winners 2024',
        'Goat Winners 2024',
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

  const onPressViewProfile = () => {
    if (!isLastItem) {
      trackEventCleverTap(TRACK_EVENTS.GOAT_WINNER_CARD_CLICKED, store.AuthStore, {
        cardNumber,
        action: 'view_profile'
      })
      navigation.navigate('DrawerMyCareer', { activeTab: 3, userId: userId, userName: username, from: 'GoatCarousal' })
    }
  }

  const captureScreenAndShare = async () => {
    try {
      const imageUri = await CaptureShot.captureScreen({
        format: 'jpg',
        result: 'data-uri',
        quality: 0.8
      })

      if (imageUri) {
        await getBranchData()
        const options: any = {
          title: 'GOAT 2024',
          subject: 'GOAT 2024',
          url: imageUri,
          type: 'image/jpeg',
          failOnCancel: true
        }

        const message = shareMessage
          .replace('__NAME__', name || username)
          .replace('__AMOUNT__', `${convertNumberToCommasKLC(amount)}`)
        if (Device.isAndroid) {
          options.filename = `goat-2024-${tournamentId}`
        }
        options.message = branchLinkRef.current ? message.replace('__LINK__', branchLinkRef.current) : message.replace('__LINK__', '')

        const result = await RNShare.open(options)
        if (result) {
          setIsShareModalOpen(false)
        }
      }
    } catch (error) {
      setIsShareModalOpen(false)
      Logger.error('Goat Share Error', error)
    }
  }

  const onPressShare = () => {
    setIsShareModalOpen(true)
    trackEventCleverTap(TRACK_EVENTS.GOAT_SHARE_CLICKED, store.AuthStore, {
      cardNumber,
      action: 'share'
    })
    // To allow state update and render cycle to complete before Share
    setTimeout(captureScreenAndShare, 200)
  }

  return (
    <CustomView style={[styles.CarouselCard, hideButtons && styles.CarouselCardHideButton]}>
      <CustomImageBackground resizeMode={'stretch'} style={[styles.CardBackground, !isLastItem && styles.LastCardBackground]} source={images.image_goat_card}>
        {!isLastItem && !hideButtons && (
          <CustomPressable onPress={onPressShare} style={styles.ShareButton} hitSlop={styles.ShareHitSlop}>
            <CustomImage source={images.image_goat_share} style={styles.ShareButtonImage} />
          </CustomPressable>
        )}
        {isLastItem
          ? (
            <CustomView style={styles.LastItemAvatar}>
              <CustomImage source={images.image_goat_summary_header} style={styles.LastItemAvatarImage} />
            </CustomView>
          )
          : (
            <CustomView style={[styles.AvatarOuterRing, styles.GoatOuterRing]}>
              <CustomView style={[styles.AvatarInnerRing, styles.GoatInnerRing]}>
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
              <></>
            )
            : (
              <>
                <CustomView style={styles.UserNameContainer}>
                  <CustomFastText style={[styles.FullName, styles.GoatPlayerName]}>{name || username}</CustomFastText>
                  {name && <CustomFastText style={styles.Username}>{username}</CustomFastText>}
                </CustomView>
                <CustomImage style={styles.Divider} source={images.image_goat_gradient_divider} />
                <CustomView style={styles.AddressContainer}>
                  <Icon name={'location-icon'} size={16} color={colors.palette.white} />
                  {!!city && <CustomFastText style={styles.Address}>{`${city}${state && ','}`}</CustomFastText>}
                  {!!state && <CustomFastText style={styles.Address}>{state}</CustomFastText>}
                </CustomView>
              </>
            )}
        </CustomView>

        {!isLastItem && (
          <CustomImageBackground resizeMode={'contain'} style={styles.AmountContainer} source={images.image_goat_amount_bg}>
            <CustomFastText style={[styles.WinText, styles.GoatWinText]}>{`WON - ${translate('common.rupee')}`}</CustomFastText>
            <CustomFastText style={[styles.WinText, styles.Amount, styles.GoatWinText]}>
              {convertNumberToCommasKLC(amount)}
            </CustomFastText>
          </CustomImageBackground>
        )}
        {isLastItem
          ? (
            <CustomView style={styles.SummaryContainer}>
              <CustomView style={styles.SummaryTop}>
                <CustomImageBackground style={styles.LastCardDataBackground} source={images.image_goat_summary_bg}>
                  <CustomText style={styles.SummaryCount}>{summaryCard.millionaires}</CustomText>
                  <CustomText style={styles.SummaryName}>Crore+ Scores</CustomText>
                </CustomImageBackground>
                <CustomImageBackground style={styles.LastCardDataBackground} source={images.image_goat_summary_bg}>
                  <CustomText style={styles.SummaryCount}>{summaryCard.lakhPatis}</CustomText>
                  <CustomText style={styles.SummaryName}>Million+ Scores</CustomText>
                </CustomImageBackground>
              </CustomView>
              <CustomView style={[styles.SummaryTop, styles.SummaryBottom]}>
                <CustomImageBackground style={styles.LastCardDataBackground} source={images.image_goat_summary_bg}>
                  <CustomText style={styles.SummaryCount}>{summaryCard.itmPlayer}</CustomText>
                  <CustomText style={styles.SummaryName}>Lac+ Scores</CustomText>
                </CustomImageBackground>
                <CustomImageBackground style={styles.LastCardDataBackground} source={images.image_goat_summary_bg}>
                  <CustomText style={styles.SummaryCount}>{summaryCard.moneyFromSatty}</CustomText>
                  <CustomText style={styles.SummaryName}>Total Entries</CustomText>
                </CustomImageBackground>
              </CustomView>
            </CustomView>
          )
          : (
            <>
              {!hideButtons && (
                <CustomView style={styles.ButtonContainer}>
                  <Button onPress={onPressViewProfile} buttonStyle={[styles.Button, styles.GoatButtonStyle]} title={'View Profile'} titleStyle={[styles.ButtonTitle, styles.GoatButtonTitle]} />
                </CustomView>
              )}
            </>
          )}
      </CustomImageBackground>
    </CustomView>
  )
}

export const GoatCarousel = ({
  winners,
  summaryCard,
  hideButtons,
  setIsShareModalOpen,
  storeData,
  setCurrentItemIndex
}) => {
  const timeoutRef = useRef<Timeout>(null)
  const scrollY = useSharedValue(0, true)
  const width = Device.screenWidth
  const carouselHeight = hideButtons ? 340 : 370
  const paginationRef = useRef(null)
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
        setCurrentItemIndex(newActiveIndex)

        if (lastIndexRef.current !== null) {
          trackEventCleverTap(TRACK_EVENTS.GOAT_WINNER_CARD_SWIPED, storeData.AuthStore, { CardNumber: lastIndexRef.current + 1 })
        }

        if (newActiveIndex !== (paginationRef.current as any)?.currentActiveIndex) {
          (paginationRef.current as any)?.setActiveIndex(newActiveIndex)
        }

        lastIndexRef.current = newActiveIndex
        lastHandledIndexRef.current = newActiveIndex
        setLastHandledIndex(newActiveIndex)
      }
    },
    [winners]
  )

  useEffect(() => () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }
  }, [])

  const renderItem = ({ item, index }: { item: any; index: number }) => {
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
        summaryCard={summaryCard}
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
