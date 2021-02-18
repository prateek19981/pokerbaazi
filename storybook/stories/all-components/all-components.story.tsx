import * as React from 'react'
import { StyleSheet, View, ViewStyle, ImageStyle } from 'react-native'
import { Button } from 'react-native-elements'
import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../views'
import { Icon, colors } from '@theme'
import { Switch, CardView, LottieView, PieChart, RangeSlider } from '@components'
import { AudioPlayer } from '@utils'

import WheelLottie from './assets/lottie.json'
import SvgImage from './assets/svg-image.svg'
import IconObject from '../../../app/theme/fonts/IcoMoon-Config.json'
import { CustomImage } from '../../../app/components/custom-image/custom-image'

const cardImage = { uri: 'image_card' }

declare const module

// IMPORTANT: This preloads sounds on application launch,
// which is probably okay for demo purposes, but not for
// production. Should reimplement sound preload mechanics
// and preload sounds before they are expected to be used.

const styles = StyleSheet.create({
  AudioButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  } as ViewStyle,
  AudioButton: {
    width: 50,
  },
  HorizontalSliders: {} as ViewStyle,
  VerticalSliders: {
    // flex: 1,
    // width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-around',
  } as ViewStyle,
  LottieStyle: {
    width: 155,
    height: 155,
    alignSelf: 'center',
  } as ViewStyle,
  CardView: {
    alignSelf: 'center',
    borderRadius: 10,
    width: 1095 * 0.12,
    height: 1607 * 0.12,
  } as ViewStyle,
  CardViewImage: {
    borderRadius: 10,
    overflow: 'hidden',
    width: '100%',
    height: '100%',
  } as ImageStyle,
  Switch: {
    paddingHorizontal: 0,
    alignItems: 'center',
  }
})

storiesOf('Poker Story', module).add('All Components', () => (
  <Story>
    <UseCase text="Should play audio clips">
      <View style={styles.AudioButtonsContainer}>
        <Button title="Flop" onPress={() => AudioPlayer.playSound('flop')} containerStyle={styles.AudioButton} />
        <Button title="Turn" onPress={() => AudioPlayer.playSound('turn')} containerStyle={styles.AudioButton} />
        <Button title="River" onPress={() => AudioPlayer.playSound('river')} containerStyle={styles.AudioButton} />
        <Button title="Win" onPress={() => AudioPlayer.playSound('win')} containerStyle={styles.AudioButton} />
      </View>
    </UseCase>
    <UseCase text="Switch" style={styles.Switch}>
      <Switch/>
    </UseCase>
    <UseCase text="Should support horizontal sliders" style={styles.HorizontalSliders}>
      <RangeSlider
        activeColor={colors.palette.blue}
        inActiveColor={colors.palette.greyE2}
        horizontal={true}
        type={'value'}
        sliderMin={0}
        sliderMax={5}
        step={1}
        handleSize={20}
        barWidth={10}
        snapping={true}
        containerStyle={{ height: 50 }}
        debounceDelay={16}
      />
      <RangeSlider
        activeColor={colors.palette.blue}
        inActiveColor={colors.palette.greyE2}
        horizontal={true}
        type={'range'}
        sliderMin={0}
        sliderMax={5}
        step={1}
        handleSize={20}
        barWidth={10}
        snapping={true}
        containerStyle={{ height: 50 }}
        debounceDelay={16}
      />
    </UseCase>
    <UseCase text="Should support vertical sliders" style={styles.VerticalSliders}>
      <RangeSlider
        activeColor={colors.palette.blue}
        inActiveColor={colors.palette.greyE2}
        horizontal={false}
        type={'value'}
        sliderMin={0}
        sliderMax={5}
        step={1}
        handleSize={20}
        barWidth={10}
        snapping={true}
        containerStyle={{ width: 50, height: 200 }}
        debounceDelay={16}
      />
      <RangeSlider
        activeColor={colors.palette.blue}
        inActiveColor={colors.palette.greyE2}
        horizontal={false}
        type={'range'}
        sliderMin={0}
        sliderMax={5}
        step={1}
        handleSize={20}
        barWidth={10}
        snapping={true}
        containerStyle={{ width: 50, height: 200 }}
        debounceDelay={16}
      />
    </UseCase>
    <UseCase text="Should render a pie-chart">
      <PieChart
        containerStyle={{ alignSelf: 'center' }}
        segmentPercents={[10, 20, 30, 10]}
        strokeWidth={20}
        defaultColor={colors.palette.greyE2}
        segmentColors={[colors.palette.green8B, colors.palette.red4E, colors.palette.orange43, colors.palette.angry]}
      />
    </UseCase>
    <UseCase text="Should render lottie or stub">
      <LottieView style={styles.LottieStyle} source={WheelLottie} autoPlay loop />
    </UseCase>
    <UseCase text="Should render SVG image">
      <SvgImage height={50} />
    </UseCase>
    <UseCase text="Should render tapable CardView">
      <CardView isTouchable={true} shadowRatio={1.25} isShowAnimation={true} style={styles.CardView} onPress={() => {}}>
        <CustomImage source={cardImage} style={styles.CardViewImage} />
      </CardView>
    </UseCase>
    <UseCase text="Should render custom icon font">
      <View style={{
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
      }}>
        {IconObject.icons.map(icon => <Icon name={icon.icon.tags[0]} key={icon.icon.tags[0]} size={20} style={{ margin: 10 }} color={colors.palette.black}/>)}
      </View>
    </UseCase>
  </Story>
))
