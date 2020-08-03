import React, { FunctionComponent, useCallback, useEffect, useMemo } from 'react'
import { Animated, StatusBar, View, InteractionManager, TouchableOpacity, Image } from 'react-native'
import Svg, { Ellipse } from 'react-native-svg'
import { DrawerActions, useNavigation } from '@react-navigation/native'
import { Header } from 'react-native-elements'

import { Carousel, Pagination, HeaderIcon } from '../../components'
import { colors } from '../../theme'
import device from '../../utils/device'

import { styles } from './lobby-home-screen.styles'
import { MainCard, TinyCard } from './components'

export interface LobbyHomeProps {
  toggleToolTip?: () => void
  toolTip?: boolean
}

// TODO:
// 1 - fix naming of styles
// 2- what is better to use
const tinyCarouselData = ['lottie-1', 'lottie-2', 'lottie-3']
const mainCarouselData = [
  'cash-games',
  'tournaments',
  'open-face',
  'freerolls',
  'sit-and-go',
]

export const LobbyHomeScreen: FunctionComponent<LobbyHomeProps> = props => {
  const navigation = useNavigation()
  const navigateToDrawer = () => {
    // navigation.navigate('DrawerNavigation')
    navigation.dispatch(DrawerActions.openDrawer())
  }

  const tinyCarousel = {
    width: device.screenWidth - 40,
    height: 140,
    marginTop: 10
  }

  const mainCarousel = {
    width: device.screenWidth,
    itemWidth: device.screenWidth * 0.73,
    height: (
      device.screenHeight -
      tinyCarousel.height -
      device.tabBarHeight -
      tinyCarousel.marginTop -
      device.statusBarHeight
    )
  }

  let showStats = false
  let showImage = false

  if (device.screenHeight >= 648 + 60) {
    showStats = true
    showImage = true
  } else if (device.screenHeight >= 586 + 40) {
    showImage = true
  } else if (device.screenHeight >= 446 + 50) {
    showStats = true
  }

  const _renderMainItem = useCallback(({ item, animatedValue, index, itemHeight }) => {
    const transform = [{
      scale: animatedValue.interpolate({
        inputRange: [index - 1, index, index + 1],
        outputRange: [0.75, 1, 0.75],
        extrapolate: 'clamp'
      })
    }, {
      translateX: animatedValue.interpolate({
        inputRange: [index - 1, index, index + 1],
        outputRange: [-50, 0, 50],
        extrapolate: 'clamp'
      })
    }]

    const switchTo = (cardId) => {
      InteractionManager.runAfterInteractions(() => {
        // switch (cardId) {
        //   case 'tournaments':
        //     navigation.navigate('LobbyTournament')
        //     break
        //   case 'open-face':
        //     navigation.navigate('LobbyOfc')
        //     break
        //   default:
        //     navigation.navigate('LobbyCashGames')
        //     break
        // }
      })
    }

    return (
      <Animated.View
        style={{ transform }}
      >
        <MainCard
          preset={item}
          itemHeight={itemHeight}
          totalPlayersCount={3}
          onViewTapped={switchTo}
          onSeatTapped={() => console.log('bye')}
          showEyeButton={true}
          showImage={showImage}
          showStats={showStats}
          // actionMethod={props.toggleToolTip()}
          toolTip={props.toolTip}
        />
      </Animated.View>
    )
  }, [props.toolTip, props.toggleToolTip])

  const _renderTinyItem = useCallback(({ item }) => (
    <TinyCard presetName={item} />
  ), [])

  const _renderTinyPagination = useCallback(({ data, animatedValue }) => (
    <Pagination animatedValue={animatedValue} total={data.length}/>
  ), [])

  const mainCarouselStyles = useMemo(() => ({
    paddingTop: 5,
    paddingLeft: (device.screenWidth - mainCarousel.itemWidth) / 2,
    paddingRight: (device.screenWidth - mainCarousel.itemWidth) / 2,
  }), [])

  return (
    <View style={styles.Root}>
      <Header
        // leftComponent={<MyCustomLeftComponent />}
        // centerComponent={<MyCustomCenterComponent />}
        // rightComponent={<MyCustomRightComponent />}
      />
      <Svg height="160" width="100%" style={styles.BackgroundImage}>
        <Ellipse cx="50%" cy="70" rx="70%" ry="110" fill={colors.palette.blue04} />
      </Svg>
      <StatusBar barStyle="light-content" translucent={false} backgroundColor={colors.palette.blue04} />

      <View
        style={[styles.Card, {
          height: tinyCarousel.height,
          marginTop: tinyCarousel.marginTop,
          width: tinyCarousel.width,
          backgroundColor: colors.palette.white,
          shadowColor: colors.palette.shadowColor,
        }]}>
        <Carousel
          height={tinyCarousel.height}
          width={tinyCarousel.width}
          itemWidth={tinyCarousel.width}
          data={tinyCarouselData}
          renderItem={_renderTinyItem}
          renderPagination={_renderTinyPagination}
        />
      </View>
      <Carousel
        height={mainCarousel.height}
        width={mainCarousel.width}
        itemWidth={mainCarousel.itemWidth}
        initialIndex={1}
        data={mainCarouselData}
        contentContainerStyle={mainCarouselStyles}
        autoplay
        loop
        interval={4000}
        renderItem={_renderMainItem}
      />
    </View>
  )
}
