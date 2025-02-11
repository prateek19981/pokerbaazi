import { getEmojiSource, getImage } from '@assets'
import { Device } from '@baazi-games/rn-utils-device'
import { CustomImage, CustomImageBackground, CustomLinearGradient, CustomLottieView, CustomText, CustomView, ReanimatedCarousel } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { observer } from 'mobx-react-lite'
import React, { useEffect, useRef, useState } from 'react'
import Animated, { interpolate, runOnJS, useAnimatedReaction, useAnimatedStyle } from 'react-native-reanimated'
import { makeStyles } from './aic-banners.styles.ts'
import { aicConfig } from '../../models/app-static-config/aic-config.ts'

const bannerWidth = Device.screenWidth - 100

interface IAICBanners {
  type: string
  title: string
  images: {
    imageUri?: string
  }[]
  lotties: number[]
  imageStyle: ObjectType
}
interface ItemProps {
  item?: {
    imageUri?: string
  }
  index: number
  animationValue: Animated.SharedValue<number>
  imageStyle: ObjectType
  isImage: boolean
  lottieId: number
}

const CustomItem: React.FC<ItemProps> = ({ item, index, animationValue, imageStyle, isImage, lottieId }) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const lottieRef = useRef<any>(null)

  // Define play and pause on the JS thread
  const playLottie = () => {
    lottieRef.current?.play?.()
  }

  const pauseLottie = () => {
    lottieRef.current?.pause?.()
  }

  useAnimatedReaction(
    () => animationValue.value,
    (value, prev) => {
      if (value === 0 && prev !== 0) {
        // Now centered — play
        runOnJS(playLottie)()
      } else if (prev === 0 && value !== 0) {
        // Moved away — pause/stop
        runOnJS(pauseLottie)()
      }
    },
    [animationValue]
  )

  const maskStyle = useAnimatedStyle(() => {
    const opacity = interpolate(animationValue.value, [-1, 0, 1], [0.4, 1, 0.4])

    return {
      opacity
    }
  }, [animationValue])

  return (
    <Animated.View style={[styles.BannerImageContainer, maskStyle]} key={index}>
      <CustomView style={styles.BannerImageView}>
        {isImage
          ? <CustomImage resizeMode={'contain'} style={[styles.BannerImageStyle, imageStyle]} source={{ uri: item?.imageUri }} />
          : <CustomLottieView ref={lottieRef} source={getEmojiSource(lottieId)} style={[styles.BannerImageStyle, imageStyle]} autoPlay={false} loop={true} />
        }
      </CustomView>
    </Animated.View>
  )
}

const AicBannerAnimation = (props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const { images, imageStyle, lotties } = props

  const carouselData = images?.length ? images : lotties
  const isImage = images?.length > 0

  const renderItem = ({ item, index, animationValue }): React.JSX.Element => (
    <CustomItem
      key={index}
      index={index}
      animationValue={animationValue}
      item={isImage ? item : {}}
      isImage={isImage}
      imageStyle={imageStyle}
      lottieId={!isImage ? item : null}
    />
  )

  const carousalConfig = {
    parallaxScrollingOffset: 50,
    parallaxScrollingScale: 1,
    parallaxAdjacentItemScale: 0.4
  }

  return (
    <CustomView pointerEvents={'none'}>
      <ReanimatedCarousel
        // height={(342 / 296) * (bannerWidth / 4)}
        style={styles.CarouselStyle}
        loop={true}
        autoPlayInterval={2000}
        width={bannerWidth / 2}
        autoPlay={true}
        enabled={false}
        data={carouselData}
        renderItem={renderItem}
        vertical={false}
        mode={'parallax'}
        modeConfig={carousalConfig}
      />
    </CustomView>
  )
}

export const AicBanners: React.FC = observer(() => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const store = useStores()
  const { aicAvatar = [] } = store.AppConfigStore
  const aicEmojiLotties  = store.AppStaticConfigStore.emojiConfig?.aicPremium || []
  const aicThrowablesLotties  = store.AppStaticConfigStore.throwableConfig?.aicPremium || []

  const {
    aicBannersConfig = {}
  } = store.AppStaticConfigStore.aicConfig || aicConfig

  const [bannerList, setBannerList] = useState<IAICBanners[]>([])

  useEffect(() => {
    const list: Array<{type: string; images?: []; lotties?: number[]; title: string; imageStyle: ObjectType}> = []
    if (aicEmojiLotties.length) {
      const bannerConfig = aicBannersConfig.aicEmoji
      bannerConfig?.show && list.push({ type: 'aicEmoji', title: bannerConfig.title, imageStyle: bannerConfig.imageStyle, lotties: aicEmojiLotties })
    }
    if (aicThrowablesLotties.length) {
      const bannerConfig = aicBannersConfig.aicTheme
      bannerConfig?.show && list.push({ type: 'aicTheme', title: bannerConfig.title, imageStyle: bannerConfig.imageStyle, lotties: aicThrowablesLotties })
    }
    if (aicAvatar.length) {
      const bannerConfig = aicBannersConfig.aicAvatar
      bannerConfig?.show && list.push({ type: 'aicAvatar', title: bannerConfig.title, imageStyle: bannerConfig.imageStyle, images: aicAvatar })
    }
    setBannerList(list)
  }, [aicEmojiLotties, aicThrowablesLotties, aicAvatar])

  const VerticalLines = (): React.JSX.Element => (
    <CustomView style={styles.VerticalLines}>
      <CustomView style={styles.FirstLine} />
      <CustomView style={styles.SecondLine} />
      <CustomView style={styles.ThirdLine} />
    </CustomView>
  )

  const HeaderRow = (title: string): React.JSX.Element => (
    <CustomView style={styles.HeaderRow}>
      <CustomLinearGradient
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        colors={[colors.palette.white00, colors.palette.black15]}
        style={styles.HeaderGradient}
      />
      {VerticalLines()}
      <CustomText style={styles.HeaderText}>{title}</CustomText>
      <CustomView style={styles.RightPart}>{VerticalLines()}</CustomView>
      <CustomLinearGradient
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        colors={[colors.palette.black15, colors.palette.white00]}
        style={styles.HeaderGradient}
      />
    </CustomView>
  )

  const renderItem = ({ item, index }: { item: IAICBanners; index: number }): React.JSX.Element => (
    <CustomView style={styles.BannerContainer} key={index}>
      <CustomImageBackground source={getImage('image_aic_banner_bg')} style={styles.BannerView} resizeMode={'contain'}>
        <CustomText style={styles.BannerText}>{item.title}</CustomText>
        <AicBannerAnimation images={item.images} imageStyle={item.imageStyle} lotties={item.lotties} />
      </CustomImageBackground>
    </CustomView>
  )
  const carousalConfig = {
    parallaxScrollingOffset: 100,
    parallaxScrollingScale: 1,
    parallaxAdjacentItemScale: 0.85
  }

  if (!bannerList?.length) return
  return (
    <CustomView style={styles.AicBanners}>
      {HeaderRow('PRIVILEGES')}
      <ReanimatedCarousel
        height={(342 / 296) * (Device.screenWidth - 100)}
        loop={true}
        autoPlayInterval={2000}
        width={Device.screenWidth}
        autoPlay={false}
        enabled
        data={bannerList}
        renderItem={renderItem}
        vertical={false}
        mode={'parallax'}
        modeConfig={carousalConfig}
        panGestureHandlerProps={{ activeOffsetX: [-10, 10], activeOffsetY: [-1000000, 1000000] }}
      />
    </CustomView>
  )
})
