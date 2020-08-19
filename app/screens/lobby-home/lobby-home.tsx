import React, { FunctionComponent, useCallback, useEffect } from 'react'
import { InteractionManager, StatusBar, TouchableOpacity, View } from 'react-native'
import Svg, { Ellipse } from 'react-native-svg'
import Animated from 'react-native-reanimated'
import { DrawerActions, TabActions, useIsFocused, useNavigation } from '@react-navigation/native'

import { CardView, Carousel, IconHeader, Pagination, ScreenHeader } from '../../components'
import { colors } from '@theme'
import { Device } from '@utils'

import { mainCarousel, styles, tinyCarousel } from './lobby-home.styles'
import { MainCard, TinyCard } from './components'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'

const {
  interpolate,
  Extrapolate,
} = Animated

export interface LobbyHomeProps {
  toggleToolTip?: () => void
  toolTip?: boolean
}

const tinyCarouselData = ['lottie-1', 'lottie-2', 'lottie-3']

const mainCarouselData = ['cash-games', 'tournaments', 'open-face', 'freerolls', 'sit-and-go']

const getMainCardInfo = () => {
  let showStats = false
  let showImage = false

  if (Device.screenHeight >= 678 + 60) {
    showStats = true
    showImage = true
  } else if (Device.screenHeight >= 596 + 40) {
    showImage = true
  } else if (Device.screenHeight >= 476 + 50) {
    showStats = true
  }

  return {
    showStats,
    showImage,
  }
}

export const LobbyHome: FunctionComponent<LobbyHomeProps> = observer(props => {
  const navigation = useNavigation()
  const isFocused = useIsFocused()
  const rootStore = useStores()

  const { showStats, showImage } = getMainCardInfo()
  const jumpToCashier = TabActions.jumpTo('Cashier')

  useEffect(() => {
    navigation.dispatch(DrawerActions.closeDrawer())
  }, [])

  const renderMainItem = useCallback(
    ({ item, animatedIndex, index }) => {
      const transform = [
        {
          scale: interpolate(animatedIndex, {
            inputRange: [index - 1, index, index + 1],
            outputRange: [0.75, 1, 0.75],
            extrapolate: Extrapolate.CLAMP,
          }),
        },
        {
          translateX: interpolate(animatedIndex, {
            inputRange: [index - 1, index, index + 1],
            outputRange: [-50, 0, 50],
            extrapolate: Extrapolate.CLAMP,
          }),
        },
      ]

      const switchTo = preset => {
        InteractionManager.runAfterInteractions(() => {
          switch (preset) {
            case 'cash-games':
              navigation.navigate('MainCashGames')
              break
            case 'tournaments':
              navigation.navigate('MainTourneys')
              break
            default:
              break
          }
        })
      }

      return (
        <Animated.View style={{ transform }}>
          <MainCard
            preset={item}
            totalPlayersCount={3}
            onViewTapped={switchTo}
            // onViewTapped={() => {}}
            onSeatTapped={() => {}}
            showEyeButton={true}
            showImage={showImage}
            showStats={showStats}
            // actionMethod={props.toggleToolTip()}
            toolTip={props.toolTip}
          />
        </Animated.View>
      )
    },
    [props.toolTip, props.toggleToolTip],
  )

  const renderTinyItem = useCallback(({ item }) => <TinyCard preset={item} />, [])

  const renderTinyPagination = useCallback(
    ({ data, animatedIndex }) => <Pagination animatedIndex={animatedIndex} total={data.length} />,
    [],
  )

  const getRightComponent = () => (
    <>
      <TouchableOpacity onPress={() => navigation.dispatch(jumpToCashier)}>
        <IconHeader icon="wallet" style={styles.Icon} />
      </TouchableOpacity>
      <IconHeader icon="notification" style={styles.Icon} />
    </>
  )

  return (
    <View style={styles.Container}>
      <Svg height="160" width="100%" style={styles.BackgroundImage}>
        <Ellipse cx="50%" cy="70" rx="70%" ry="110" fill={colors.palette.blue04} />
      </Svg>
      <ScreenHeader
        rightComponent={getRightComponent()}
        showUserAvatar={true}
        avatarImage={rootStore.UserInfoStore.avatarImage}
      />
      <StatusBar barStyle="light-content" translucent={true} backgroundColor={colors.palette.blue04} />
      <CardView
        style={[
          styles.Card,
          {
            height: tinyCarousel.height,
            marginTop: tinyCarousel.marginTop,
            width: tinyCarousel.width,
            backgroundColor: colors.palette.white,
            shadowColor: colors.palette.shadowColor,
          },
        ]}
      >
        <Carousel
          width={tinyCarousel.width}
          itemWidth={tinyCarousel.width}
          data={tinyCarouselData}
          renderItem={renderTinyItem}
          renderPagination={renderTinyPagination}
        />
      </CardView>
      <Carousel
        width={mainCarousel.width}
        itemWidth={mainCarousel.itemWidth}
        initialIndex={1}
        data={mainCarouselData}
        contentContainerStyle={styles.MainCarouselContent}
        style={styles.MainCarousel}
        autoplay={isFocused}
        loop
        interval={5000}
        renderItem={renderMainItem}
      />
    </View>
  )
})
