import React, { useCallback, useEffect, useMemo } from 'react'
import { Animated, StatusBar, Text, TouchableOpacity, View } from 'react-native'
import { Header } from 'react-native-elements'
import { Audio } from 'expo-av'
import { Carousel, Pagination, RangeSlider } from '../../components'
import device from '../../utils/device'
import { useStores } from '../../models'
import styles, { mainCarousel, tinyCarousel } from './tests-screen.styles'

const soundFlop = require('./assets/sound-flop.mp3')
const soundTurn = require('./assets/sound-turn.mp3')
const soundRiver = require('./assets/sound-river.mp3')
const soundWin = require('./assets/sound-win.mp3')
const roomId = 101875
const tournamentId = 100
const serverId = 1
const gameType = 1
const timeout = 4000
export const TestsScreen: React.FunctionComponent = props => {
  // const testValue = new Animated.Value(250)
  const step = 100

  // const snapValue =
  //   Animated.subtract(
  //     Animated.add(testValue, step / 2),
  //     Animated.modulo(Animated.add(testValue, step / 2), step)
  //   )

  // setTimeout(() => console.log(snapValue.__getValue()), 0)
  // const { GameTableListStore } = useStores()
  const rootStore = useStores()
  const [sliderValue, setSliderValue] = React.useState(1)
  const [sliderRangeValue, setSliderRangeValue] = React.useState({ maximum: 4, minimum: 2 })

  const [tinyCarouselData, setTinyCarouselData] = React.useState([
    'lottie-1',
    'lottie-2',
    'lottie-3',
  ])
  const [mainCarouselData, setMainCarouselData] = React.useState([
    'cash-games',
    'tournaments',
    'open-face',
    'freerolls',
    'sit-and-go',
  ])

  const allSounds = {}

  const loadAudio = async (id, src) => {
    if (!allSounds[id]) {
      allSounds[id] = await Audio.Sound.createAsync(src)
    }
    return allSounds[id]
  }

  const playAudio = async id => {
    try {
      await allSounds[id].sound.replayAsync()
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    ;(async () => {
      await loadAudio('flop', soundFlop)
      await loadAudio('turn', soundTurn)
      await loadAudio('river', soundRiver)
      await loadAudio('win', soundWin)
    })()
  })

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
    const transform = [
      {
        scale: animatedValue.interpolate({
          inputRange: [index - 1, index, index + 1],
          outputRange: [0.75, 1, 0.75],
          extrapolate: 'clamp',
        }),
      },
      // {
      //   translateX: animatedValue.interpolate({
      //     inputRange: [index - 1, index, index + 1],
      //     outputRange: [-50, 0, 50],
      //     extrapolate: 'clamp'
      //   })
      // }
    ]

    return (
      <Animated.View style={{ transform }}>
        <View style={styles.MainItem}>
          <Text style={styles.Text}>{index}</Text>
        </View>
      </Animated.View>
    )
  }, [])

  const _renderTinyItem = useCallback(
    ({ index }) => (
      <View style={styles.TinyItem}>
        <Text style={styles.Text}>{index}</Text>
      </View>
    ),
    [],
  )

  const _renderTinyPagination = useCallback(
    ({ data, animatedValue }) => <Pagination animatedValue={animatedValue} total={data.length}/>,
    [],
  )

  const mainCarouselStyles = useMemo(
    () => ({
      paddingTop: 5,
      paddingLeft: (device.screenWidth - mainCarousel.itemWidth) / 2,
      paddingRight: (device.screenWidth - mainCarousel.itemWidth) / 2,
    }),
    [],
  )

  // function joinRoom() {
  //   const animationEvent = [
  //     'dealCards',
  //     'showSpinner',
  //     'stopShowSpinner',
  //     'revealCards',
  //     'showWinning',
  //     'stopShowSpinner',
  //     'collectChips',
  //     'betChips',
  //     'showStaticChips',
  //     'shiftSeats',
  //     'resetGameTableConfig',
  //     'roomConfig',
  //     'initialCaption',
  //     'showCardsOnAvatar',
  //     'showStaticTableCards',
  //     'showBackCards',
  //     'resetUserActionBadge',
  //     'removeBackCards',
  //   ]
  //   let event
  //   // console.log('Room joined')
  //   // setTimeout(async () => {
  //   //   await GameTableListStore.enterRoom({}, roomId, tournamentId, serverId, gameType)
  //   //   GameTableListStore.addTable(roomId)
  //   //   event = await GameTableListStore.tables[0].getEventInstance()
  //   //   await GameTableListStore.tables[0].responseHandler()
  //   //   animationEvent.map(ele => {
  //   //     event.on(ele, data => console.log(new Date().toISOString(), ele, ':', data && data))
  //   //   })
  //   // }, timeout)
  // }

  return (
    <>
      <StatusBar hidden={true}/>
      <Header
        leftComponent={{ icon: 'menu', color: '#fff' }}
        centerComponent={{ text: 'MY TITLE', style: { color: '#fff' } }}
        rightComponent={{ icon: 'home', color: '#fff' }}
      />
      <View style={styles.Container}>
        {/* <Card /> */}
        {/* <Divider style={{ backgroundColor: 'blue' }} /> */}
        {/* <LottieView style={styles.Lottie} source={Lottie} autoPlay loop/> */}
        {/* <Divider style={{ backgroundColor: 'blue' }} /> */}
        {/* <TouchableOpacity onPress={() => playAudio('flop')}><Text>Flop</Text></TouchableOpacity> */}
        {/* <TouchableOpacity onPress={() => playAudio('turn')}><Text>Turn</Text></TouchableOpacity> */}
        {/* <TouchableOpacity onPress={() => playAudio('river')}><Text>River</Text></TouchableOpacity> */}
        {/* <TouchableOpacity onPress={() => playAudio('win')}><Text>Win</Text></TouchableOpacity> */}
        {/* <Divider style={{ backgroundColor: 'blue' }} /> */}

        {/* horizontal + single */}
        <RangeSlider
          horizontal={true}
          type={'value'}
          sliderMin={0}
          sliderMax={5}
          step={1}
          value={sliderValue}
          valueMin={sliderRangeValue.minimum}
          valueMax={sliderRangeValue.maximum}
          handleSize={20}
          barWidth={10}
          snapping={true}
          onValueChange={setSliderValue}
          onSelectedRangeChange={setSliderRangeValue}
        />

        {/* horizontal + range */}
        <RangeSlider
          horizontal={true}
          type={'range'}
          sliderMin={0}
          sliderMax={5}
          step={1}
          value={sliderValue}
          valueMin={sliderRangeValue.minimum}
          valueMax={sliderRangeValue.maximum}
          handleSize={20}
          barWidth={10}
          snapping={true}
          onValueChange={setSliderValue}
          onSelectedRangeChange={setSliderRangeValue}
        />

        {/* <View style={{ flex: 1, flexDirection: 'row' }}> */}

        {/* vertical + single */}
        <RangeSlider
          containerStyle={{ flex: 2 }}
          horizontal={false}
          type={'value'}
          sliderMin={0}
          sliderMax={5}
          step={1}
          value={sliderValue}
          valueMin={sliderRangeValue.minimum}
          valueMax={sliderRangeValue.maximum}
          handleSize={20}
          barWidth={10}
          snapping={true}
          onValueChange={setSliderValue}
          onSelectedRangeChange={setSliderRangeValue}
        />

        {/* vertical + range */}
        <RangeSlider
          containerStyle={{ flex: 2 }}
          horizontal={false}
          type={'range'}
          sliderMin={0}
          sliderMax={5}
          step={1}
          value={sliderValue}
          valueMin={sliderRangeValue.minimum}
          valueMax={sliderRangeValue.maximum}
          handleSize={20}
          barWidth={10}
          snapping={true}
          onValueChange={setSliderValue}
          onSelectedRangeChange={setSliderRangeValue}
        />
        {/*
        </View>

        <Text>{sliderValue}</Text>
        <Text>{sliderRangeValue.minimum} - {sliderRangeValue.maximum}</Text> */}
        <Carousel
          height={tinyCarousel.height}
          width={tinyCarousel.width}
          itemWidth={tinyCarousel.width}
          data={tinyCarouselData}
          renderItem={_renderTinyItem}
          renderPagination={_renderTinyPagination}
        />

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

      {/* <View style={styles.tableContainer}> */}
      {/*  <TouchableOpacity */}
      {/*    style={styles.tableButtons} */}
      {/*    onPress={async () => { */}
      {/*      if (!GameTableListStore.isLogin) { */}
      {/*        await rootStore.login('User777', 'test123') */}
      {/*        await GameTableListStore.login() */}
      {/*      } else console.info('You are already logged in') */}
      {/*    }} */}
      {/*  > */}
      {/*    <Text>Login</Text> */}
      {/*  </TouchableOpacity> */}
      {/*  <TouchableOpacity */}
      {/*    style={styles.tableButtons} */}
      {/*    onPress={async () => { */}
      {/*      if (GameTableListStore.isLogin) { */}
      {/*        const isTableActive = GameTableListStore.alreadyOpenTables.includes(roomId) */}
      {/*        if (!isTableActive) joinRoom() */}
      {/*        else console.log('Table already open') */}
      {/*      } else console.info('You are not logged in') */}
      {/*    }} */}
      {/*  > */}
      {/*    <Text>Enter table</Text> */}
      {/*  </TouchableOpacity> */}
      {/*  <TouchableOpacity */}
      {/*    onPress={() => { */}
      {/*      if (GameTableListStore.isLogin && GameTableListStore.alreadyOpenTables.length !== 0) { */}
      {/*        GameTableListStore.leaveRoom(roomId, 0) */}
      {/*      } else console.log('No room joined') */}
      {/*    }} */}
      {/*    style={styles.tableButtons} */}
      {/*  > */}
      {/*    <Text>Leave table</Text> */}
      {/*  </TouchableOpacity> */}
      {/* </View> */}
    </>
  )
}
