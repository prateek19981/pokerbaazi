import React, { useEffect, useCallback, useMemo } from 'react'
import { StatusBar, Animated, Text,TouchableOpacity, View } from 'react-native'
import { Header } from 'react-native-elements'
import { Audio } from 'expo-av'
import { Slider, Carousel, Pagination } from '../../components'
import device from '../../utils/device'
import { useStores } from '../../models'
import styles, { tinyCarousel, mainCarousel } from './tests-screen.styles'

import Card from './assets/card.svg'

const soundFlop = require('./assets/sound-flop.mp3')
const soundTurn = require('./assets/sound-turn.mp3')
const soundRiver = require('./assets/sound-river.mp3')
const soundWin = require('./assets/sound-win.mp3')

export const TestsScreen: React.FunctionComponent = (props) => {
  // const testValue = new Animated.Value(250)
  // const step = 100;

  // const snapValue =
  //   Animated.subtract(
  //     Animated.add(testValue, step / 2),
  //     Animated.modulo(Animated.add(testValue, step / 2), step)
  //   )

  // setTimeout(() => console.log(snapValue.__getValue()), 0)
  const { GameTableListStore } = useStores()
  const [sliderValue, setSliderValue] = React.useState(1)
  const [sliderRangeValue, setSliderRangeValue] = React.useState({ maximum: 5, minimum: 0 })

  const [tinyCarouselData, setTinyCarouselData] = React.useState(['lottie-1', 'lottie-2', 'lottie-3'])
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
    const transform = [{
      scale: animatedValue.interpolate({
        inputRange: [index - 1, index, index + 1],
        outputRange: [0.75, 1, 0.75],
        extrapolate: 'clamp'
      })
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
      <Animated.View
        style={{ transform }}
      >
        <View style={styles.MainItem}>
          <Text style={styles.Text}>{index}</Text>
        </View>
      </Animated.View>
    )
  }, [])

  const _renderTinyItem = useCallback(({ index }) => (
    <View style={styles.TinyItem}>
      <Text style={styles.Text}>{index}</Text>
    </View>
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
    <>
      <StatusBar hidden={true}/>
      <Header
        leftComponent={{ icon: 'menu', color: '#fff' }}
        centerComponent={{ text: 'MY TITLE', style: { color: '#fff' } }}
        rightComponent={{ icon: 'home', color: '#fff' }}
      />
      <View style={styles.Container}>

        {/* <Card/> */}
        {/* <Divider style={{ backgroundColor: 'blue' }} /> */}
        {/* <LottieView style={styles.Lottie} source={Lottie} autoPlay loop/> */}
        {/* <Divider style={{ backgroundColor: 'blue' }} /> */}
        {/* <TouchableOpacity onPress={() => playAudio('flop')}><Text>Flop</Text></TouchableOpacity> */}
        {/* <TouchableOpacity onPress={() => playAudio('turn')}><Text>Turn</Text></TouchableOpacity> */}
        {/* <TouchableOpacity onPress={() => playAudio('river')}><Text>River</Text></TouchableOpacity> */}
        {/* <TouchableOpacity onPress={() => playAudio('win')}><Text>Win</Text></TouchableOpacity> */}
        {/* <Divider style={{ backgroundColor: 'blue' }} /> */}

        {/* horizontal + single */}
        {/* <Slider
          horizontal={true}
          type={'value'}
          sliderMin={0}
          sliderMax={5}
          step={1}
          value={sliderValue}
          rangeMinValue={sliderRangeValue.minimum}
          rangeMaxValue={sliderRangeValue.maximum}
          handleSize={20}
          barWidth={10}
          snapping={true}
          onValueChange={setSliderValue}
          onSelectedRangeChange={setSliderRangeValue}
        /> */}

        {/* horizontal + range */}
        {/* <Slider
          horizontal={true}
          type={'range'}
          sliderMin={0}
          sliderMax={5}
          step={1}
          value={sliderValue}
          rangeMinValue={sliderRangeValue.minimum}
          rangeMaxValue={sliderRangeValue.maximum}
          handleSize={20}
          barWidth={10}
          snapping={true}
          onValueChange={setSliderValue}
          onSelectedRangeChange={setSliderRangeValue}
        /> */}

        {/* <View style={{flex: 1, flexDirection: 'row'}}> */}

        {/* vertical + single */}
        {/* <Slider
            containerStyle={{flex: 2}}
            horizontal={false}
            type={'value'}
            sliderMin={0}
            sliderMax={5}
            step={1}
            value={sliderValue}
            rangeMinValue={sliderRangeValue.minimum}
            rangeMaxValue={sliderRangeValue.maximum}
            handleSize={20}
            barWidth={10}
            snapping={true}
            onValueChange={setSliderValue}
            onSelectedRangeChange={setSliderRangeValue}
          /> */}

        {/* vertical + range */}
        {/* <Slider
            containerStyle={{flex: 2}}
            horizontal={false}
            type={'range'}
            sliderMin={0}
            sliderMax={5}
            step={1}
            value={sliderValue}
            rangeMinValue={sliderRangeValue.minimum}
            rangeMaxValue={sliderRangeValue.maximum}
            handleSize={20}
            barWidth={10}
            snapping={true}
            onValueChange={setSliderValue}
            onSelectedRangeChange={setSliderRangeValue}
          /> */}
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
      <View
        style={{
          flexDirection: 'row',
          flex: 1,
          justifyContent: 'space-evenly',
          alignItems: 'center',
          width: '100%',
        }}
      >
        <TouchableOpacity
          style={{
            backgroundColor: 'yellow',
            height: 30,
            justifyContent: 'center',
            borderWidth: 2,
          }}
          onPress={async () => {
            await GameTableListStore.login()
            setTimeout(async () => {
              await GameTableListStore.enterRoom({})
              await GameTableListStore.tables[0].getEventInstance()
              await GameTableListStore.tables[0].responseHandler()
            }, 2000)
          }}
        >
          <Text>Enter table</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            GameTableListStore.leaveRoom(101875, 0)
          }}
          style={{
            backgroundColor: 'yellow',
            height: 30,
            justifyContent: 'center',
            borderWidth: 2,
          }}
        >
          <Text>Leave table</Text>
        </TouchableOpacity>
      </View>
    </>
  )
}
