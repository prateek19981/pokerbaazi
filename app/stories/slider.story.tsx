import * as React from 'react'
import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../storybook/views'
import { View } from 'react-native'
import { RangeSlider } from '../components'

declare const module

storiesOf('Poker Story', module)
  // .addDecorator(fn => <StoryScreen>{fn()}</StoryScreen>)
  .add('Range Slider Story', () => (
    <Story>
      <UseCase text="horizontal + single">
        <RangeSlider
          horizontal={true}
          type={'value'}
          sliderMin={0}
          sliderMax={5}
          step={1}
          handleSize={20}
          barWidth={10}
          snapping={true}
        />
      </UseCase>

      <UseCase text="horizontal + range">
        <RangeSlider
          horizontal={true}
          type={'range'}
          sliderMin={0}
          sliderMax={5}
          step={1}
          handleSize={20}
          barWidth={10}
          snapping={true}
        />
      </UseCase>

      <View style={{ flexDirection: 'row', flex: 1 }}>
        <View style={{ flex: 1 }}>
          <UseCase text="vertical + single">
            <RangeSlider
              horizontal={false}
              type={'value'}
              sliderMin={0}
              sliderMax={5}
              step={1}
              handleSize={20}
              barWidth={10}
              snapping={true}
              containerStyle={{ height: 200 }}
            />
          </UseCase>
        </View>
        <View style={{ flex: 1 }}>
          <UseCase text="vertical + range">
            <RangeSlider
              horizontal={false}
              type={'range'}
              sliderMin={0}
              sliderMax={5}
              step={1}
              handleSize={20}
              barWidth={10}
              snapping={true}
              containerStyle={{ height: 200 }}
            />
          </UseCase>
        </View>
      </View>
    </Story>
  ))
