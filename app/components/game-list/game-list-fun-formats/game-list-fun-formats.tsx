import React, { FunctionComponent, useCallback, useRef } from 'react'
import { Animated, NativeScrollEvent, NativeSyntheticEvent, View } from 'react-native'
import { useTheme } from '@theme'
import { useStores } from '@models'
import { deeplinkNavigate, images, TRACK_EVENTS, trackCustomEventFirebase, trackEventCleverTap } from '@utils'
import { useNavigation } from '@react-navigation/native'
import { CustomHorizontalList } from '../../custom-horizontal-list'
import { CustomImage, CustomPressable, CustomText } from '../../custom-native-components'
import { makeStyles } from './game-list-fun-formats.styles'

interface GameListFunFormatsProps {
  funBanners: any
  showCustomScrollbar?: boolean
}

export const GameListFunFormats: FunctionComponent<GameListFunFormatsProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const navigation = useNavigation()

  const { cashGameConfig } = store.AppStaticConfigStore

  const { showCustomScrollbar = true, funBanners = [] } = props

  const scrollXPosition = useRef(0)
  const animatedValue = useRef(new Animated.Value(0)).current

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
      <CustomPressable onPress={onItemPress} style={styles.BannerContainer}>
        <CustomImage
          style={styles.BannerContainerImage}
          resizeMode={'contain'}
          source={{ uri: item.imageUri }}
        />
      </CustomPressable>
    )
  }, [])

  const onScrollListener = useRef((e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const newScrollXPosition = e?.nativeEvent?.contentOffset?.x
    if (newScrollXPosition !== scrollXPosition.current) {
      animatedValue.setValue(newScrollXPosition)
      scrollXPosition.current = newScrollXPosition
    }
  }).current

  if (!cashGameConfig?.funBannersEnabled || !funBanners.length) {
    return null
  }

  const opacityStyle = {
    opacity: animatedValue.interpolate({
      inputRange: [0, 100],
      outputRange: [1, 0],
      extrapolate: 'clamp',
    }),
    transform: [{
      scale: animatedValue.interpolate({
        inputRange: [0, 100],
        outputRange: [1, 0.8],
        extrapolate: 'clamp',
      }),
    }]
  }

  return (
    <View testID='game-list-fun-format-item' style={styles.SectionContainer}>
      <Animated.View style={[styles.AnimatedDescription, opacityStyle]}>
        <CustomImage source={images['emoji_image_14']} style={styles.FunImage}/>
        <CustomText style={styles.SectionMainTitle}>Try these{`\n`}fun formats</CustomText>
      </Animated.View>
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
    </View>
  )
}
