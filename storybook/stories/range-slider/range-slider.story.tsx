import * as React from 'react'
import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../views'
import { View } from 'react-native'
import { RangeSlider } from '../../../app/components'

declare const module

storiesOf('Poker Story', module)
  // .addDecorator(fn => <StoryScreen>{fn()}</StoryScreen>)
  .add('Range Slider', () => (
    <Story>

      <UseCase text="Horizontal + Single">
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

      <UseCase text="Horizontal + Range">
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

          <UseCase text="Vertical + Single">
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

          <UseCase text="Vertical + Range">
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
