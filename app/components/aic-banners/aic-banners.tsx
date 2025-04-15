import { EmojiPreset, getEmojiImage, getEmojiSource, getImage } from '@assets'
import { Device } from '@baazi-games/rn-utils-device'
import { CustomImage, CustomImageBackground, CustomLinearGradient, CustomLottieView, CustomText, CustomView, ReanimatedCarousel } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { observer } from 'mobx-react-lite'
import React, { useCallback, useEffect, useRef, useState } from 'react'
import Animated, { interpolate, useAnimatedStyle } from 'react-native-reanimated'
import { aicConfig } from '../../models/app-static-config/aic-config.ts'
import { makeStyles } from './aic-banners.styles.ts'

const bannerWidth = Device.screenWidth - 100

const enum AicBannerType {
  EMOJI= 'aicEmoji',
  THEME = 'aicTheme',
  AVATAR = 'aicAvatar'
}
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
  type: AicBannerType
  activeIndex: number
  isActive: boolean
}

const CustomItem: React.FC<ItemProps> = React.memo(({ item, index, animationValue, imageStyle, isImage, lottieId, type, activeIndex, isActive }) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const lottieRef = useRef<any>(null)

  const emoji = type === AicBannerType.EMOJI && EmojiPreset?.emojis?.find(emoji => Number(emoji.id) === lottieId)
  const throwables = type === AicBannerType.THEME && EmojiPreset?.throwingObjects?.find(throwables => Number(throwables.id) === lottieId)

  const staticImage = emoji || throwables
  const isCentered = (activeIndex === index) && isActive

  const maskStyle = useAnimatedStyle(() => {
    const opacity = interpolate(animationValue.value, [-1, 0, 1], [0.4, 1, 0.4])

    return {
      opacity
    }
  }, [animationValue])

  return (
    <Animated.View style={[styles.BannerImageContainer, maskStyle]}>
      <CustomView style={styles.BannerImageView}>
        {isImage
          ? <CustomImage resizeMode={'contain'} style={[styles.BannerLottieStyle, imageStyle]} source={{ uri: item?.imageUri }} />
          : (!isCentered && staticImage?.image) ? <CustomImage style={[styles.BannerImageStyle, imageStyle]} source={getEmojiImage(staticImage?.image)} resizeMode={'stretch'} />
            : <CustomLottieView ref={lottieRef} source={getEmojiSource(lottieId)} style={[styles.BannerLottieStyle, imageStyle]} autoPlay={true} loop={true} />
        }
      </CustomView>
    </Animated.View>
  )
})

const AicBannerAnimation = React.memo((props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const [activeIndex, setActiveIndex] = useState(0)

  const { images, imageStyle, lotties, type, isActive } = props

  const carouselData = images?.length ? images : lotties
  const isImage = images?.length > 0

  const renderItem = useCallback(({ item, index, animationValue }): React.JSX.Element =>
    (<CustomItem
      key={`${type}${index}`}
      index={index}
      animationValue={animationValue}
      item={isImage ? item : {}}
      isImage={isImage}
      imageStyle={imageStyle}
      lottieId={!isImage ? item : null}
      type={type}
      activeIndex={activeIndex}
      isActive={isActive}
    />), [images, activeIndex, isActive])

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
        autoPlay={isActive}
        enabled={false}
        data={carouselData}
        renderItem={renderItem}
        vertical={false}
        mode={'parallax'}
        modeConfig={carousalConfig}
        onSnapToItem={(i) => setActiveIndex(i)}
      />
    </CustomView>
  )
})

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
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const list: Array<{type: string; images?: []; lotties?: number[]; title: string; imageStyle: ObjectType}> = []
    if (aicEmojiLotties.length) {
      const bannerConfig = aicBannersConfig.aicEmoji
      bannerConfig?.show && list.push({ type: AicBannerType.EMOJI, title: bannerConfig.title, imageStyle: bannerConfig.imageStyle, lotties: aicEmojiLotties })
    }
    if (aicThrowablesLotties.length) {
      const bannerConfig = aicBannersConfig.aicTheme
      bannerConfig?.show && list.push({ type: AicBannerType.THEME, title: bannerConfig.title, imageStyle: bannerConfig.imageStyle, lotties: aicThrowablesLotties })
    }
    if (aicAvatar.length) {
      const bannerConfig = aicBannersConfig.aicAvatar
      bannerConfig?.show && list.push({ type: AicBannerType.AVATAR, title: bannerConfig.title, imageStyle: bannerConfig.imageStyle, images: aicAvatar })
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

  const renderItem = useCallback(({ item, index }: { item: IAICBanners; index: number }): React.JSX.Element => (
    <CustomView style={styles.BannerContainer} key={index}>
      <CustomImageBackground source={getImage('image_aic_banner_bg')} style={styles.BannerView} resizeMode={'contain'}>
        <CustomText style={styles.BannerText}>{item.title}</CustomText>
        {
          <AicBannerAnimation isActive={index === activeIndex} images={item.images} imageStyle={item.imageStyle} lotties={item.lotties} type={item.type} />
        }
      </CustomImageBackground>
    </CustomView>
  ), [bannerList, activeIndex])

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
        onSnapToItem={(i) => setActiveIndex(i)}
        height={(342 / 296) * (Device.screenWidth - 100)}
        loop={true}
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
