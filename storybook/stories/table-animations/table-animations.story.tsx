import * as React from 'react'
import { storiesOf } from '@storybook/react-native'
import { Story } from '../../views'
import { SpinnerStory } from './spinner.story'
import { WinnerStory } from "./winner.story"
import { CardRevealStory } from './card-reveal.story'
import { CardsDealingStory } from './cards-dealing.story'
import { ChipsStory } from "./chips.story"

storiesOf('Poker Story', module).add('Table Animations', () => (
  <Story>
    <SpinnerStory/>
    <WinnerStory/>
    <CardRevealStory/>
    <CardsDealingStory/>
    <ChipsStory/>
  </Story>
))
