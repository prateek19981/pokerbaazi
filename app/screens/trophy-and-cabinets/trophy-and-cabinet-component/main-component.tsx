import { Icon } from '@baazi-games/rn-icomoon'
import { CustomImage, CustomPressable, CustomText, CustomView, ReanimatedCarousel, ShareTrophyModal } from '@components'
import { StoreRef, useStores } from '@models'
import { useNavigation } from '@react-navigation/core'
import { styles } from '@screens'
import { translate } from '@translate'
import { Device, generateBranchObjectLink, Logger, RNShare, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import Reanimated, { Extrapolation, interpolate, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { ICarouselInstance } from 'react-native-reanimated-carousel'
import ViewShot from 'react-native-view-shot'
import {
  awardsAndCabinetShareCustomMetadata,
  calCalculateData,
  carousalConfig,
  getStyleForIndex,
  hasNonZeroTrophyId
} from './cabinet-utils'
import { DraggableTrophy } from './draggable-trophy'
import { DropZone } from './drop-zone-component'
import { ArrowLottiePlayer, HandLottiePlayer, IntroComponent, TutorialOverlay } from '../components'
import { getImage } from '@assets'
import { ShareOptions } from 'react-native-share'

const CAROUSEL_WIDTH = Device.screenWidth
const CAROUSEL_HEIGHT = 200

interface MainComponentProps {

  unArrangedData: { id: number; itemImage: string; name: string }[]

  arrangedData: ObjectType[]

  isUserCabinet: boolean

  blankCabinet: boolean

}

export const MainComponent = observer((props: MainComponentProps) => {
  const { unArrangedData, arrangedData, isUserCabinet, blankCabinet } = props

  const navigation = useNavigation()

  const dropRefs = useRef([])
  const activeDropZones = useRef(Array(9).fill(null))
  const trophiesRef = useRef([])
  const viewShotRef = useRef<ViewShot>(null)
  const branchLinkRef = useRef('')
  const carouselRef = useRef<ICarouselInstance>(null)
  const isSnapping = useRef(false)
  const dropZoneRefs = useRef(Array.from({ length: 9 }, () => ({ x: 0, y: 0, width: 0, height: 0, trophy: null })))

  const newArrangedTrophyData = arrangedData.map((item, index) => ({ ...dropZoneRefs.current[index], ...item }))
  const [dragItem, setDragItem] = useState(newArrangedTrophyData)
  const filledImageOpacitiesRef = useRef(Array.from({ length: dragItem.length }, () => useSharedValue(1)))
  const nameOpacityRef = useRef(Array.from({ length: dragItem.length }, () => useSharedValue(1)))
  const [carouselLayout, setCarouselLayout] = useState({ x: 0, y: 0, width: 0, height: 0 })
  const [data, setData] = useState(unArrangedData)
  const initialIndex = data.length > 2 ? 1 : 0
  const [currentIndex, setCurrentIndex] = useState(initialIndex)
  const [_, setHasVisibleItems] = useState(true)
  const [isShareModalOpen, setIsShareModalOpen] = useState(false)
  const [selectedTrophyId, setSelectedTrophyId] = useState(null)
  const [activeItemKey, setActiveItemKey] = useState(-1)

  const isMyUserCabinetNonEmpty = (isUserCabinet && !hasNonZeroTrophyId(dragItem) && data.length > 0)
  const store = useStores()
  const shouldSeeTrophiesTutorial = store?.AppStateStore?.trophiesTutorialCount < 1
  const turtorialView = (shouldSeeTrophiesTutorial && isMyUserCabinetNonEmpty)
  const [isTutorialActive, setIsTutorialActive] = useState(turtorialView)
  const [isIntroPlaying, setIsIntroPlaying] = useState(isMyUserCabinetNonEmpty)

  const scrollY = useSharedValue(0, true)

  const carouselContainerStyle = useAnimatedStyle(() => {
    const translateY = interpolate(
      scrollY.value,
      [-CAROUSEL_HEIGHT, 0, CAROUSEL_HEIGHT],
      [-CAROUSEL_HEIGHT, 0, CAROUSEL_HEIGHT],
      Extrapolation.CLAMP
    )
    const translateX = interpolate(scrollY.value, [-CAROUSEL_HEIGHT, 0, CAROUSEL_HEIGHT], [0, 0, 0])
    return {
      transform: [{ translateY }, { translateX }],
      height: CAROUSEL_HEIGHT
    }
  }, [CAROUSEL_HEIGHT])

  // share
  const shareMessage = 'Check out my incredible collection of wins in my PokerBaazi Trophy Cabinet!\n__LINK__'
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
    try {
      const imageUri = await viewShotRef.current?.capture?.()
      if (imageUri) {
        await getBranchData()
        const options: ShareOptions = {
          title: 'Poker Cabinet',
          subject: 'Poker Cabinet',
          url: imageUri,
          type: 'image/jpeg',
          failOnCancel: true
        }

        options.message = branchLinkRef.current
          ? shareMessage.replace('__LINK__', branchLinkRef.current)
          : shareMessage.replace('__LINK__', '')

        const result = await RNShare.open(options)
        if (result) {
          setIsShareModalOpen(false)
        }
      }
    } catch (error) {
      setIsShareModalOpen(false)
      console.log('Goat Share Error', error)
    }
  }

  const onPressShare = (): void => {
    trackEventCleverTap(TRACK_EVENTS.TROPHY_CABINET_SHARED, StoreRef.store?.AuthStore, {cabinet: true, trophy: false})
    setIsShareModalOpen(true)
    setTimeout(captureScreenAndShare, 100)
  }

  const onTrophyPress = (trophyId): void => {
    setSelectedTrophyId(trophyId)
  }

  const onPressCheckOutTrophyEvents = (): void => {
    navigation.navigate('TrophyEvents')
  }

  useLayoutEffect(() => {
    setTimeout(() => {
      dropRefs.current.forEach((dropRef, index) => {
        dropRef?.measure((x, y, width, height, pageX, pageY) => {
          dropZoneRefs.current[index] = { x: pageX, y: pageY, width, height, trophy: null }
        })
      })
    }, 100)
  }, [])

  const onDragEndToCabinet = (dropZoneIndex, trophyId, trophyImage, trophyName): ObjectType | void => {
    if (dropZoneIndex === null || dropZoneIndex < 0) {
      return
    }
    setHasVisibleItems(true)
    const carouseIndex = carouselRef.current?.getCurrentIndex()
    const { updatedDragItem, updatedData } = calCalculateData({
      dropZoneIndex,
      trophyId,
      trophyImage,
      trophyName,
      dragItem,
      data,
      carouseIndex,
      carouselRef
    })
    setActiveItemKey(dropZoneIndex)
    setDragItem(updatedDragItem)
    setData([...updatedData])
    const arrangedCabinetData = updatedDragItem.map((obj) => {
      if (obj.trophyId !== null && obj.trophyId !== 0) {
        return { id: obj.trophyId }
      }
      return {}
    })
    StoreRef.store?.TrophyCabinetStore.postUserCabinetArrangement({
      arranged_trophies: arrangedCabinetData
    })
  }

  const handleCarouselLayout = useRef((event) => {
    const { x, y, width, height } = event.nativeEvent.layout
    setCarouselLayout({ x, y, width, height })
  }).current

  const hideShare = hasNonZeroTrophyId(dragItem)

  const hideTutorial = (): void => {
    if (isTutorialActive) {
      setIsTutorialActive(false)
      store.AppStateStore.updateTutorialTrophiesCount(store.AppStateStore.trophiesTutorialCount + 1)
    }
  }

  const setShakeId = (shakeIndex: number) => {
    trophiesRef.current[shakeIndex]?.shake()
    trophiesRef.current.map((trophiesItem, currentIndex) => {
      if (shakeIndex !== currentIndex){
        trophiesItem?.resetShake()
      }
    })
  }

  const onSnapToItem = (index) => {
    if (isSnapping.current) return
    isSnapping.current = true
    setTimeout(() => {
      isSnapping.current = false
    }, 200)

    if (index >= 0 && index < data.length - 1) {
      setCurrentIndex(index)
    }
  }

  useEffect(() => {
    let timer
    if (!blankCabinet && isUserCabinet) {
      timer = setTimeout(() => {
        setIsIntroPlaying(false)
      }, 1500)
    }
    return (): void => {
      timer && clearTimeout(timer)
    }
  }, [blankCabinet, isUserCabinet])

  return (
    <>
      <GestureHandlerRootView style={styles.MainContainer}>
        <CustomView style={styles.CabinetImage} onTouchStart={hideTutorial}>
          <CustomImage source={getImage('trophy_background_image_new')} style={styles.BackGroundImage} />
          <CustomView style={styles.CabinetSection}>
            <ViewShot ref={viewShotRef} options={{ format: 'jpg', quality: 0.8 }}>
              {isShareModalOpen && <CustomImage source={getImage('trophy_background_image_new')} style={styles.BackGroundImage} />}
              <CustomImage source={getImage('trophy_empty_cabinet_shelf')} style={styles.SelfImage} resizeMode={'cover'} />
              <CustomView style={{paddingHorizontal: Device.horizontalScale(9), paddingBottom: Device.horizontalScale(1), paddingTop: Device.horizontalScale(9), height: Device.horizontalScale(Device.screenHeight / 2.0)}}>
                <CustomView style={styles.CabinetDropSection}>
                  {dragItem.map((item, index) => (
                    <CustomView
                      key={index.toString()}
                      style={getStyleForIndex(index)}
                    >
                      <DropZone
                        key={`item-${index}-${index === activeItemKey ? new Date().getTime() : ''}`}
                        item={item}
                        index={index}
                        isDisabled={false}
                        dropRefs={dropRefs}
                        nameOpacityRef={nameOpacityRef}
                        filledImageOpacitiesRef={filledImageOpacitiesRef}
                        dropZoneRefs={dropZoneRefs}
                        onDragEndToDropZone={onDragEndToCabinet}
                        carouselLayout={carouselLayout}
                        activeDropZones={activeDropZones}
                        trophiesRef={trophiesRef}
                        isDraggable={isUserCabinet}
                        onTrophyPress={onTrophyPress}
                      />
                    </CustomView>
                  ))}
                </CustomView>
              </CustomView>
            </ViewShot>
          </CustomView>
          {
            !isIntroPlaying && <Reanimated.View style={[styles.CarouselContainer, carouselContainerStyle]} onLayout={handleCarouselLayout}>
              {!!isTutorialActive && (
                <>
                  <HandLottiePlayer />
                </>
              )}
              {data?.length
                ? (
                  <ReanimatedCarousel
                    key={data?.length}
                    ref={carouselRef}
                    width={CAROUSEL_WIDTH}
                    modeConfig={carousalConfig}
                    style={styles.Carousel}
                    mode={'parallax'}
                    loop={false}
                    panGestureHandlerProps={{
                      activeOffsetX: [-2, 2],
                      activeOffsetY: [-2, 2]
                    }}
                    data={data}
                    defaultIndex={Math.min(currentIndex, data.length - 1)}
                    onSnapToItem={onSnapToItem}
                    renderItem={({ item, index }: { item: { id: number; itemImage: string; name: string }; index: number }) => (
                      <CustomView style={styles.DraggableContainer} key={index}>
                        <DraggableTrophy
                          id={item.id}
                          key={item.id}
                          dropZoneRefs={dropZoneRefs}
                          nameOpacityRef={nameOpacityRef}
                          trophiesRef={trophiesRef}
                          imageName={item.itemImage}
                          name={item.name}
                          type={'Carousel'}
                          carouselLayout={carouselLayout}
                          dropRef={dropRefs.current}
                          onDragEnd={onDragEndToCabinet}
                          activeDropZones={activeDropZones}
                          filledImageOpacitiesRef={filledImageOpacitiesRef}
                          imageStyle={styles.CarouselTrophyImage}
                          isDraggable={isUserCabinet}
                          onTrophyPress={onTrophyPress}
                          setShakeId={setShakeId}
                        />
                        <CustomText style={styles.CarouselTrophyName}>{item.name}</CustomText>
                        <CustomImage source={getImage('trophy_center_tray')} style={styles.TrayImage} resizeMode='cover' />
                      </CustomView>
                    )}
                  />
                )
                : (
                  <CustomView style={styles.EmptyUnArrangedSection}>
                    <CustomImage
                      source={getImage('trophy_empty_uncatagorized_list')}
                      style={styles.EmptyUnArrangedImage}
                      resizeMode="contain"
                    />
                    <CustomText style={styles.EmptyUnArrangedText}>{'Play and win relevant tournaments\nto claim your Trophies'}</CustomText>
                  </CustomView>
                )}
            </Reanimated.View>
          }
          {!isIntroPlaying && <CustomView style={styles.StageImageContainer}>
            {data?.length
              ? (
                <CustomImage
                  source={getImage('trophy_stage_lights_on')}
                  style={styles.StageImage}
                  resizeMode="contain"
                />
              )
              : null}
            {(((isUserCabinet && hideShare) || blankCabinet) || (!isTutorialActive && hideShare && isUserCabinet))
              ? (
                <CustomPressable
                  testID={`${blankCabinet ? 'cabinet-trophy-events-0' : 'cabinet-share-trophy'}`}
                  style={styles.ShareButton}
                  onPress={blankCabinet ? onPressCheckOutTrophyEvents : onPressShare}
                >
                  {blankCabinet
                    ? (
                      <CustomText style={styles.ButtonText}>Checkout All Trophy Events</CustomText>
                    )
                    : (
                      <>
                        <Icon name={'line-share'} size={24} />
                        <CustomText style={styles.ButtonText}>Share Cabinet</CustomText>
                      </>
                    )}
                </CustomPressable>
              )
              : null}
          </CustomView>}
          {(!isIntroPlaying && isTutorialActive) && <TutorialOverlay />}
          {!!isIntroPlaying && <IntroComponent />}
        </CustomView>
      </GestureHandlerRootView>
      {!!selectedTrophyId && <ShareTrophyModal trophyId={selectedTrophyId} isUserCabinet={isUserCabinet} />}
    </>
  )
})
