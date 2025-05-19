import { EmojiPreset, getEmojiImage, getEmojiSource, getImage } from '@assets'
import { Device } from '@baazi-games/rn-utils-device'
import {
  CustomImage,
  CustomImageBackground,
  CustomLinearGradient,
  CustomLottieView,
  CustomText,
  CustomView,
  ReanimatedCarousel
} from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { observer } from 'mobx-react-lite'
import React, { FC, JSX, memo, useCallback, useEffect, useState } from 'react'
import { ImageStyle, StyleProp } from 'react-native'
import Reanimated, { interpolate, SharedValue, useAnimatedStyle, ZoomIn, ZoomOut } from 'react-native-reanimated'
import { IEmojiPreset } from '../../assets/images/images-emojis'
import { aicConfig } from '../../models/app-static-config/aic-config'
import { makeStyles } from './aic-banners.styles'

const bannerWidth = Device.screenWidth - 100
const AIC_BANNERS_CAROUSAL_HEIGHT = (342 / 296) * (Device.screenWidth - 100)

const carousalConfig = {
  parallaxScrollingOffset: 50,
  parallaxScrollingScale: 1.3,
  parallaxAdjacentItemScale: 0.35
}

const carousalOuterConfig = {
  parallaxScrollingOffset: 100,
  parallaxScrollingScale: 1,
  parallaxAdjacentItemScale: 0.85
}

const enum AicBannerType {
  EMOJI = 'aicEmoji',
  THEME = 'aicTheme',
  AVATAR = 'aicAvatar'
}

interface IAICBanners {
  type: AicBannerType
  title: string
  headerTitle: string
  headerSubTitle: string
  images: {
    imageUri?: string
  }[]
  lotties: number[]
  imageStyle: StyleProp<ImageStyle>
}

interface ItemProps {
  item?: {
    imageUri?: string
  }
  index: number
  animationValue: SharedValue<number>
  imageStyle: StyleProp<ImageStyle>
  isImage: boolean
  lottieId: number
  type: AicBannerType
  activeIndex: number
  isActive: boolean
}

const CustomItem: FC<ItemProps> = memo((props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const { item, index, animationValue, imageStyle, isImage, lottieId, type, activeIndex, isActive } = props

  const emoji: IEmojiPreset | undefined = type === AicBannerType.EMOJI
    ? EmojiPreset?.emojis?.find((emoji) => Number(emoji.id) === lottieId)
    : undefined
  const throwables: IEmojiPreset | undefined = type === AicBannerType.THEME
    ? EmojiPreset?.throwingObjects?.find((throwables) => Number(throwables.id) === lottieId)
    : undefined

  const staticImage: IEmojiPreset | undefined = emoji ?? throwables ?? undefined
  const isCentered = activeIndex === index && isActive

  const maskStyle = useAnimatedStyle(() => {
    const opacity = interpolate(animationValue.value, [-1, 0, 1], [0.4, 1, 0.4])

    return {
      opacity
    }
  }, [animationValue])

  return (
    <Reanimated.View style={[styles.BannerImageContainer, maskStyle]}>
      <CustomView style={styles.BannerImageView}>
        {isImage
          ? (
            item?.imageUri
              ? <CustomImage resizeMode={'contain'} style={[styles.BannerLottieStyle, imageStyle]} source={{ uri: item?.imageUri }} />
              : null
          )
          : !isCentered && staticImage?.image
            ? (
              <Reanimated.View entering={ZoomIn} exiting={ZoomOut}>
                <CustomImage
                  style={[styles.BannerImageStyle, imageStyle]}
                  source={getEmojiImage(staticImage?.image)}
                  resizeMode={'contain'}
                />
              </Reanimated.View>
            )
            : (
              <Reanimated.View entering={ZoomIn} exiting={ZoomOut}>
                <CustomLottieView
                  source={getEmojiSource(lottieId)}
                  style={[styles.BannerLottieStyle, imageStyle]}
                  autoPlay={true}
                  loop={true}
                />
              </Reanimated.View>
            )}
      </CustomView>
    </Reanimated.View>
  )
})

interface IAicBannerAnimationProps {
  images?: {
    imageUri?: string
  }[]
  imageStyle: StyleProp<ImageStyle>
  lotties: number[]
  type: AicBannerType
  isActive: boolean
}

const AicBannerAnimation: FC<IAicBannerAnimationProps> = memo((props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const [activeIndex, setActiveIndex] = useState(0)

  const { images, imageStyle, lotties, type, isActive } = props

  const carouselData = images?.length ? images : lotties
  const isImage = !!images?.length

  const renderItem = useCallback(({ item, index, animationValue }): JSX.Element => (
    <CustomItem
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
    />
  ), [imageStyle, isImage, type, activeIndex, isActive])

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

const VerticalLines = (): JSX.Element => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  return (
    <CustomView style={styles.VerticalLines}>
      <CustomView style={styles.FirstLine} />
      <CustomView style={styles.SecondLine} />
      <CustomView style={styles.ThirdLine} />
    </CustomView>
  )
}

const HeaderRow = (props: { title: string }): JSX.Element => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const { title } = props

  return (
    <CustomView style={styles.HeaderRow}>
      <CustomLinearGradient
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        colors={[colors.palette.white00, colors.palette.black15]}
        style={styles.HeaderGradient}
      />
      <VerticalLines />
      <CustomText style={styles.HeaderText}>{title}</CustomText>
      <CustomView style={styles.RightPart}>
        <VerticalLines />
      </CustomView>
      <CustomLinearGradient
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        colors={[colors.palette.black15, colors.palette.white00]}
        style={styles.HeaderGradient}
      />
    </CustomView>
  )
}

export const AicBanners: FC = observer(() => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  const store = useStores()
  const { aicAvatar = [] } = store.AppConfigStore
  const aicEmojiLotties = store.AppStaticConfigStore.emojiConfig?.aicPremium || []
  const aicThrowablesLotties = store.AppStaticConfigStore.throwableConfig?.aicPremium || []

  const { aicBannersConfig } = store.AppStaticConfigStore.aicConfig || aicConfig

  const [bannerList, setBannerList] = useState<IAICBanners[]>([])
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const list: IAICBanners[] = []
    if (aicEmojiLotties.length) {
      const bannerConfig = aicBannersConfig.aicEmoji
      bannerConfig?.show &&
        list.push({
          type: AicBannerType.EMOJI,
          title: bannerConfig.title,
          headerTitle: bannerConfig.headerTitle,
          headerSubTitle: bannerConfig.headerSubTitle,
          imageStyle: bannerConfig.imageStyle,
          lotties: aicEmojiLotties,
          images: []
        })
    }
    if (aicThrowablesLotties.length) {
      const bannerConfig = aicBannersConfig.aicTheme
      bannerConfig?.show &&
        list.push({
          type: AicBannerType.THEME,
          title: bannerConfig.title,
          headerTitle: bannerConfig.headerTitle,
          headerSubTitle: bannerConfig.headerSubTitle,
          imageStyle: bannerConfig.imageStyle,
          lotties: aicThrowablesLotties,
          images: []
        })
    }
    if (aicAvatar.length) {
      const bannerConfig = aicBannersConfig.aicAvatar
      bannerConfig?.show &&
        list.push({
          type: AicBannerType.AVATAR,
          title: bannerConfig.title,
          headerTitle: bannerConfig.headerTitle,
          headerSubTitle: bannerConfig.headerSubTitle,
          imageStyle: bannerConfig.imageStyle,
          images: aicAvatar,
          lotties: []
        })
    }
    setBannerList(list)
  }, [aicEmojiLotties, aicThrowablesLotties, aicAvatar])

  const renderItem = useCallback(({ item, index }: { item: IAICBanners; index: number }): JSX.Element => (
    <CustomView style={styles.BannerContainer} key={index}>
      <CustomImageBackground source={getImage('image_aic_banner_bg')} style={styles.BannerView} resizeMode={'contain'}>
        <CustomView style={styles.BannerHeaderTextContainer}>
          <CustomText style={styles.BannerHeaderText}>{item.headerSubTitle}</CustomText>
          <CustomText style={styles.BannerText}>{item.headerTitle}</CustomText>
        </CustomView>
        {
          <AicBannerAnimation
            isActive={index === activeIndex}
            images={item.images}
            imageStyle={item.imageStyle}
            lotties={item.lotties}
            type={item.type}
          />
        }
      </CustomImageBackground>
    </CustomView>
  ), [activeIndex])

  if (!bannerList?.length) {
    return null
  }

  return (
    <CustomView style={styles.AicBanners}>
      <HeaderRow title={'GAME TABLE PRIVILEGES'} />
      <ReanimatedCarousel
        onSnapToItem={(i) => setActiveIndex(i)}
        height={AIC_BANNERS_CAROUSAL_HEIGHT}
        loop={true}
        width={Device.screenWidth}
        autoPlay={false}
        enabled
        data={bannerList}
        renderItem={renderItem}
        vertical={false}
        mode={'parallax'}
        modeConfig={carousalOuterConfig}
        panGestureHandlerProps={{ activeOffsetX: [-10, 10], activeOffsetY: [-1000000, 1000000] }}
      />
    </CustomView>
  )
})
