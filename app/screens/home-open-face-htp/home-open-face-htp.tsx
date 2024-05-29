import React, { useMemo, useRef } from 'react'
import { View } from 'react-native'

import { styles } from './home-open-face-htp.styles'
import {
  CustomFastText,
  CustomImage,
  CustomShadowedView,
  CustomTouchableOpacity,
  IconHeader,
  ScreenHeaderScrollable,
  ScreenHeaderScrollableImage,
  ScreenHeaderScrollableOverflow,
} from '@components'
import Reanimated, { useAnimatedScrollHandler, useSharedValue } from 'react-native-reanimated'
import { getImage } from '@assets'
import { colors } from '@theme'
import { useStores } from '@models'
import { Device } from '@baazi-games/rn-utils-device'
import { deeplinkNavigate } from '@utils'
import { useNavigation } from '@react-navigation/native'

const ListHeaderComponent = ({ header }) => {
  return (
    <View style={styles.RowContainerHeader}>
      {header.map(text => (
        <CustomFastText key={text} style={[styles.EqualWidth, styles.ScoreTextHeader]}>{text}</CustomFastText>
      ))}
    </View>
  )
}

const HandContent = ({ data }) => {

  const renderItem = useRef(({ item, index }) => (
    <View style={styles.RowContainer} key={`${index}`}>
      {item.map((text, i) => (
        <CustomFastText key={`${text}-${index}-${i}`} style={[styles.EqualWidth, styles.ScoreText]}>{text}</CustomFastText>
      ))}
    </View>
  )).current

  return (
    <View style={styles.HandContentContainer}>
      <View style={styles.HandContentHeader}>
        <CustomFastText style={styles.HandContentHeaderText}>{data.title || 'Open Face Poker Hands Score Sheet'}</CustomFastText>
        <CustomImage source={getImage('ofc_pineapple_logo')} style={styles.OFCPineappleLogo} />
      </View>
      <CustomShadowedView style={styles.ScoresContainerShadow}>
        <ListHeaderComponent header={data.header} />
        {data.content.map((item, index) => renderItem({ item, index }))}
      </CustomShadowedView>
    </View>
  )
}

const FANTASY_IMAGE_WIDTH = Math.min(Device.screenWidth - 32, 400)

export const HomeOpenFaceHtp = () => {

  const navigation = useNavigation()
  const store = useStores()
  const { ofcHowToPlay } = store.AppStaticConfigStore.ofcGameConfig || {}

  const scrollY = useSharedValue(0, true)

  const onScrollListener = useAnimatedScrollHandler(({ contentOffset: { y } }) => {
    scrollY.value = y
  })

  const fantasyImageSizeStyle = useMemo(() => {
    return {
      width: FANTASY_IMAGE_WIDTH,
      height: FANTASY_IMAGE_WIDTH * (ofcHowToPlay?.fantasyImageRatio || 1.8)
    }
  }, [ofcHowToPlay?.fantasyImageRatio])

  const onVideoPress = useRef(() => {
    if (ofcHowToPlay?.videoImageRedirection) {
      deeplinkNavigate(navigation, ofcHowToPlay.videoImageRedirection, store)
    }
  }).current

  const onBannerPress = useRef(() => {
    if (ofcHowToPlay?.headerImageRedirection) {
      deeplinkNavigate(navigation, ofcHowToPlay.headerImageRedirection, store)
    }
  }).current

  const onPlayPress = useRef(() => {
    navigation.navigate('HomeOpenFace')
  }).current

  return (
    <View style={styles.Container}>
      <ScreenHeaderScrollableOverflow scrollY={scrollY} scrollableHeaderOverflowStyle={styles.HeaderOverflow} />
      <Reanimated.ScrollView
        onScroll={onScrollListener}
        showsVerticalScrollIndicator={false}
        bounces={true}
        alwaysBounceVertical={true}
      >
        <CustomTouchableOpacity activeOpacity={1} onPress={onBannerPress}>
          <ScreenHeaderScrollableImage
            scrollY={scrollY}
            imageSource={{ uri: ofcHowToPlay.headerImageUri || "" }}
            imageRatio={ofcHowToPlay.headerImageRatio}
            imageContainerStyle={styles.HeaderImageContainer}
            resizeMode={'cover'}
          />
        </CustomTouchableOpacity>
        <View style={styles.ListContainer}>
          <CustomFastText style={styles.IntroText}>{ofcHowToPlay.introText || ""}</CustomFastText>
          <CustomShadowedView>
            <CustomTouchableOpacity style={styles.OFCVideoContainer} onPress={onVideoPress}>
              <CustomImage source={{ uri: ofcHowToPlay.videoImageUri || "" }} style={styles.VideoImage} resizeMode={'cover'} />
            </CustomTouchableOpacity>
          </CustomShadowedView>
          <HandContent data={ofcHowToPlay.middleBottomRowData} />
          <HandContent data={ofcHowToPlay.topRowData} />
          <CustomImage source={{ uri: ofcHowToPlay.fantasyImageUri || "" }} style={[styles.FantasyExplainImage, fantasyImageSizeStyle]} resizeMode={'contain'} />
        </View>
      </Reanimated.ScrollView>
      <ScreenHeaderScrollable
        scrollY={scrollY}
        scrollableHeaderBackgroundStyle={styles.ScrollableHeaderBackground}
        backButtonColor={colors.palette.whiteFF}
      />
      <CustomTouchableOpacity style={styles.FloatingActionContainer} onPress={onPlayPress}>
        <CustomFastText style={styles.PlayNowText}>PLAY NOW</CustomFastText>
        <IconHeader icon={'header-back'} color={colors.palette.green1F6} size={24} style={styles.RedirectionIcon} />
      </CustomTouchableOpacity>
    </View>
  )
}
