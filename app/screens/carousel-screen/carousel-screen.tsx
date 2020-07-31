import * as React from 'react'
import { View } from 'react-native'
import { ScrollView } from 'react-native-gesture-handler'

import { carouselStyles as styles } from './carousel-screen.styles'
import { CarouselProps } from './carousel-screen.props'
import { LobbyMainCarouselCard, LobbyMainCarouselCardWelcome, LobbyTinyCarouselSlide } from "../../screens"
import Presets from '../../screens/lobby-welcome/lobby-tiny-carousel-slider/lobby-tiny-carousel.presets'

const slidesArray = [
  // 'welcome': null,
  'cash-games',
  'tournaments',
  'open-face',
  'freerolls',
  'sit-and-go',
]

const ENTRIES = ['lottie-1', 'lottie-2', 'lottie-3']

export const CarouselScreen: React.FunctionComponent<CarouselProps> = (props: CarouselProps) => {
  const renderCardSlide = (name) => {
    return (
      <LobbyMainCarouselCard
        preset={name}
        totalPlayersCount={200}
        onViewTapped={() => console.warn('onViewTapped')}
        onSeatTapped={() => console.warn('onSeatTapped')}
        showEyeButton={true}
        showImage={true}
        showStats={false}
        actionMethod={() => console.warn('actionMethod')}
        toolTip={true}
      />
    )
  }

  return (
    <ScrollView style={[styles.Container, props.style]}>
      <ScrollView horizontal style={styles.ScrollViewContainer}>
        {slidesArray.map((name) => {
          return (
            <View key={name} style={styles.SlideContainer}>
              {
                renderCardSlide(name)
              }
            </View>)
        })}
      </ScrollView>
      <View style={styles.WelcomeContainer}>
        <LobbyMainCarouselCardWelcome userFirstName={'userFirstName'} userTipText={'userTipText'} text={'text'}/>
      </View>
      <ScrollView horizontal style={styles.ScrollViewContainer}>
        {ENTRIES.map((name, index) => {
          return (
            <View key={index}>
              {
                <LobbyTinyCarouselSlide lotties={Presets[ENTRIES[index]]}/>
              }
            </View>)
        })}
      </ScrollView>
    </ScrollView>
  )
}
