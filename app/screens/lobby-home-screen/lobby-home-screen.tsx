import React, { FunctionComponent, useCallback } from 'react'
import { Animated, InteractionManager, StatusBar, View } from 'react-native'
import Svg, { Ellipse } from 'react-native-svg'
import { DrawerActions, useIsFocused, useNavigation } from '@react-navigation/native'
import { Header } from 'react-native-elements'

import { AvatarIcon, Carousel, HeaderIcon, Pagination } from '../../components'
import { colors } from '../../theme'
import { Device } from '../../utils'

import { mainCarousel, styles, tinyCarousel } from './lobby-home-screen.styles'
import { MainCard, TinyCard } from './components'
import { observer } from 'mobx-react-lite'
import { useStores } from '../../models'

export interface LobbyHomeProps {
  toggleToolTip?: () => void
  toolTip?: boolean
}

const tinyCarouselData = ['lottie-1', 'lottie-2', 'lottie-3']
const mainCarouselData = ['cash-games', 'tournaments', 'open-face', 'freerolls', 'sit-and-go']

const getMainCardInfo = () => {
  let showStats = false
  let showImage = false

  if (Device.screenHeight >= 648 + 60) {
    showStats = true
    showImage = true
  } else if (Device.screenHeight >= 586 + 40) {
    showImage = true
  } else if (Device.screenHeight >= 446 + 50) {
    showStats = true
  }

  return {
    showStats,
    showImage,
  }
}

export const LobbyHomeScreen: FunctionComponent<LobbyHomeProps> = observer(props => {
  const navigation = useNavigation()
  const isFocused = useIsFocused()
  const rootStore = useStores()

  const { showStats, showImage } = getMainCardInfo()
  // const [tableId, setTableId] = useState('')
  // console.log('----------------------->', rootStore.GameTables.get(tableId))
  // useEffect(() => {
  //   // rootStore.CashGameStore.groups.getCashGameGroupList()
  //   ;(async () => {
  //     const id = await rootStore.createGameTableConnection(103329, 1, 1, 1)
  //     setTableId(id)
  //     // console.log(id)
  //   })()
  // }, [])

  const renderMainItem = useCallback(
    ({ item, animatedValue, index }) => {
      const transform = [
        {
          scale: animatedValue.interpolate({
            inputRange: [index - 1, index, index + 1],
            outputRange: [0.75, 1, 0.75],
            extrapolate: 'clamp',
          }),
        },
        {
          translateX: animatedValue.interpolate({
            inputRange: [index - 1, index, index + 1],
            outputRange: [-50, 0, 50],
            extrapolate: 'clamp',
          }),
        },
      ]

      const switchTo = preset => {
        InteractionManager.runAfterInteractions(() => {
          switch (preset) {
            case 'tournaments':
              // navigation.navigate('LobbyTournament')
              break
            case 'open-face':
              // navigation.navigate('LobbyOfc')
              break
            default:
              navigation.navigate('LobbyTournament')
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
    ({ data, animatedValue }) => <Pagination animatedValue={animatedValue} total={data.length} />,
    [],
  )

  // @ts-ignore
  const getLeftComponent = () => (
    <AvatarIcon
      icon={rootStore.UserInfoStore.avatarImage}
      style={styles.AvatarIcon}
      onPress={() => navigation.dispatch(DrawerActions.toggleDrawer())}
    />
  )

  const getRightComponent = () => (
    <View style={styles.HeaderRight}>
      <HeaderIcon icon="wallet" style={styles.Icon} />
      <HeaderIcon icon="notification" style={styles.Icon} />
    </View>
  )

  return (
    <View style={styles.Root}>
      <Svg height="160" width="100%" style={styles.BackgroundImage}>
        <Ellipse cx="50%" cy="70" rx="70%" ry="110" fill={colors.palette.blue04} />
      </Svg>
      <Header
        containerStyle={styles.Header}
        leftComponent={getLeftComponent()}
        rightComponent={getRightComponent()}
      />
      <StatusBar
        barStyle="light-content"
        translucent={true}
        backgroundColor={colors.palette.blue04}
      />
      <View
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
      </View>
      <Carousel
        width={mainCarousel.width}
        itemWidth={mainCarousel.itemWidth}
        initialIndex={1}
        data={mainCarouselData}
        contentContainerStyle={styles.MainCarouselContent}
        style={styles.MainCarousel}
        autoplay={isFocused}
        loop
        interval={4000}
        renderItem={renderMainItem}
      />
    </View>
  )
})
