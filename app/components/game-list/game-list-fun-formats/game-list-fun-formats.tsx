import React, { FunctionComponent, useCallback, useRef } from 'react'
import { NativeScrollEvent, NativeSyntheticEvent, View } from 'react-native'
import { useTheme } from '@theme'
import { useStores } from '@models'
import { deeplinkNavigate, Device, images, TRACK_EVENTS, trackCustomEventFirebase, trackEventCleverTap } from '@utils'
import { useNavigation } from '@react-navigation/native'
import { CustomHorizontalList } from '../../custom-horizontal-list'
import { CustomFastText, CustomImage, CustomTouchable, CustomTouchableOpacity } from '../../custom-native-components'
import { makeStyles } from './game-list-fun-formats.styles'
import Reanimated, { Extrapolation, FadeInLeft, interpolate, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'

interface GameListFunFormatsProps {
  funBanners: any
  showCustomScrollbar?: boolean
}

const FunContainer = Device.isIOS ? CustomTouchable : CustomTouchableOpacity
const Container = Device.isIOS ? Reanimated.createAnimatedComponent(View) : View
const ReanimatedView = Reanimated.createAnimatedComponent(View)

export const GameListFunFormats: FunctionComponent<GameListFunFormatsProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const navigation = useNavigation()

  const { cashGameConfig } = store.AppStaticConfigStore

  const { showCustomScrollbar = true, funBanners = [] } = props

  const scrollXPosition = useRef(0)
  const animatedValue = useSharedValue(0, true)

  const renderItem = useCallback(({ item }) => {

    const onItemPress = () => {
      deeplinkNavigate(navigation, item, store, 'BANNERS')
      trackCustomEventFirebase(TRACK_EVENTS.CASH_FUN_BANNER_CLICKED, store.AuthStore,
        {
          name: item.name || "",
          buttonText: item.buttonText || "",
          bannerType: ""
        }
      )
      // common banner clicked event
      trackEventCleverTap(TRACK_EVENTS.BANNER_CLICKED, store.AuthStore, {
        banner_name: item.name,
        lobby_name: 'Game list fun formats',
        redirection: item,
        banner_type: 'Fun Formats',
      })
    }

    return (
      <FunContainer onPress={onItemPress} style={styles.BannerContainer}>
        <CustomImage
          style={styles.BannerContainerImage}
          resizeMode={'contain'}
          source={{ uri: item.imageUri }}
        />
      </FunContainer>
    )
  }, [])

  const onScrollListener = useRef((e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const newScrollXPosition = e?.nativeEvent?.contentOffset?.x
    if (newScrollXPosition !== scrollXPosition.current) {
      animatedValue.value = newScrollXPosition
      scrollXPosition.current = newScrollXPosition
    }
  }).current

  const opacityStyle = useAnimatedStyle(() => {
    const opacity = interpolate(animatedValue.value, [0, 100], [1, 0], Extrapolation.CLAMP)
    const scale = interpolate(animatedValue.value, [0, 100], [1, 0.8], Extrapolation.CLAMP)
    return {
      opacity,
      transform: [{ scale }]
    }
  })

  if (!cashGameConfig?.funBannersEnabled || !funBanners.length) {
    return null
  }

  return (
    <Container
      testID='game-list-fun-format-item'
      style={styles.SectionContainer}
      entering={FadeInLeft.springify()}
    >
      <ReanimatedView style={[styles.AnimatedDescription, opacityStyle]}>
        <CustomImage source={images['emoji_image_14']} style={styles.FunImage}/>
        <CustomFastText style={styles.SectionMainTitle}>Try these{`\n`}fun formats</CustomFastText>
      </ReanimatedView>
      <CustomHorizontalList
        keyExtractor={(item, index) => (`BEGINNER-${String(index)}`)}
        containerStyle={styles.SectionBannerContainer}
        contentContainerStyle={styles.FlashScrollableView}
        scrollEnabled={funBanners?.length > 1}
        data={funBanners.filter((item) => !(item?.redirectionParams?.extraParams?.superHoldem && !store.AppStaticConfigStore?.superHoldemGameConfig?.superHoldemEnabled))}
        renderItem={renderItem}
        showIndicator={funBanners?.length > 1 ? showCustomScrollbar : false}
        onScroll={onScrollListener}
      />
    </Container>
  )
}
