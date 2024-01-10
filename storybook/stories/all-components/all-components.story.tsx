import React from 'react'
import { View } from 'react-native'

import { VideoComponent, CardView, CustomButton, CustomImage, CustomLottieView, PieChart, RangeSlider, Icon, Switch } from '@components'
import { colors } from '@theme'
import { AudioPlayer, images } from '@utils'

import WheelLottie from './assets/lottie.json'
import SvgImage from './assets/svg-image.svg'
import IconObject from '../../../app/components/icon/IcoMoon-Config.json'
import { Story, UseCase } from '../../views'
import { styles } from './all-components.story.styles'

const cardImage = { uri: 'image_card' }

export const AllComponentsStory = () => {
  return (
    <Story>
      <UseCase text = "PokerComponents">
      </UseCase>

        <View style={styles.PokerTvContainer}>
            {
            new Array(4).fill('').map((item, index) => {
              return <VideoComponent
              key={index}
              videoSrc=''
              type = 'carousel'
              overlay={{
                thumbnail: images.thumbnail_sample,
                title: 'Overlay Title Video',
                showLiveIcon: true
              }}
              /> })}
        </View>

        <View style={styles.PokerTvContainer}>
            {
            new Array(4).fill('').map((item, index) => {
              return <VideoComponent
              key={index}
              videoSrc=''
              type = 'sub-series'
              overlay={{
                thumbnail: images.thumbnail_sample,
                title: 'Overlay Title Video',
                numberOfVideos: "10",
              }}
              /> })}
        </View>

        <View style={styles.PokerTvContainer}>
            {
            new Array(4).fill('').map((item, index) => {
              return <VideoComponent
              key={index}
              videoSrc=''
              type='shorts-list'
              overlay={{
                thumbnail: images.thumbnail_sample,
                title: 'Overlay Title Video',
              }}
              /> })}
        </View>

        <View style={styles.PokerTvContainer}>
            {
            new Array(4).fill('').map((item, index) => {
              return <VideoComponent
              key={index}
              videoSrc=''
              type = 'videos-horizontal-list'
              overlay={{
                thumbnail: images.thumbnail_sample,
                title: 'Overlay Title Video',
                duration: '22.12',
                progress: 0.4,
                showProgress: true
              }}
              /> })}
        </View>

        <View style={{}}>
            {
            new Array(2).fill('').map((item, index) => {
              return <VideoComponent
              key={index}
              videoSrc=''
              type = 'videos-vertical-list'
              overlay={{
                thumbnail: images.thumbnail_sample,
                title: 'Overlay Title Video',
                duration: '22.12'
              }}
              /> })}
        </View>

      <UseCase text="Should play audio clips">
        <View style={styles.AudioButtonsContainer}>
          <CustomButton
            title="Flop"
            type={'solid'}
            onPress={() => AudioPlayer.playSound('flop')}
            style={styles.Button}
            titleStyle={styles.ButtonTitle}
          />
          <CustomButton
            title="Turn"
            type={'solid'}
            onPress={() => AudioPlayer.playSound('turn')}
            style={styles.Button}
            titleStyle={styles.ButtonTitle}
          />
          <CustomButton
            title="River"
            type={'solid'}
            onPress={() => AudioPlayer.playSound('river')}
            style={styles.Button}
            titleStyle={styles.ButtonTitle}
          />
          <CustomButton
            title="Win"
            type={'solid'}
            onPress={() => AudioPlayer.playSound('chipDistribution')}
            style={styles.Button}
            titleStyle={styles.ButtonTitle}
          />
        </View>
      </UseCase>
      <UseCase text="Switch" style={styles.Switch}>
        <Switch />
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
          containerStyle={styles.HorizontalSliderContainer}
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
          containerStyle={styles.HorizontalSliderContainer}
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
          containerStyle={styles.VerticalSliderContainer}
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
          containerStyle={styles.VerticalSliderContainer}
          debounceDelay={16}
        />
      </UseCase>
      <UseCase text="Should render a pie-chart">
        <PieChart
          containerStyle={styles.PieChartContainer}
          segmentPercents={[10, 20, 30, 10]}
          strokeWidth={20}
          defaultColor={colors.palette.greyE2}
          segmentColors={[colors.palette.green8B, colors.palette.red4E, colors.palette.orange43, colors.palette.angry]}
        />
      </UseCase>
      <UseCase text="Should render lottie or stub">
        <CustomLottieView style={styles.LottieStyle} source={WheelLottie} autoPlay loop />
      </UseCase>
      <UseCase text="Should render SVG image">
        <SvgImage height={50} />
      </UseCase>
      <UseCase text="Should render tappable CardView">
        <CardView isTouchable={true} shadowRatio={1.25} isShowAnimation={true} style={styles.CardView} onPress={() => {}}>
          <CustomImage source={cardImage} style={styles.CardViewImage} />
        </CardView>
      </UseCase>
      <UseCase text="Should render custom icon font">
        <View style={styles.CustomIcon}>
          {IconObject.icons.map((icon, index) => (
            <Icon
              name={icon.icon.tags[0]}
              key={`${icon.icon.tags[0]} - ${index}`}
              size={20} style={styles.M10}
              color={colors.palette.black}
            />
          ))}
        </View>
      </UseCase>
    </Story>
  )
}
