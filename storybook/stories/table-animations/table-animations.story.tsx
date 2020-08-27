import * as React from 'react'
import { storiesOf } from '@storybook/react-native'
import { Story } from '../../views'
import { SpinnerStory } from './spinner.story'
// import { WinnerStory } from "./winner.story"
import { DealerStory } from './dealer.story'
import { OpenCardsStory } from './open-cards.story'
import { CardsDealingStory } from './cards-dealing.story'
import { ChipsStory } from "./chips.story"

storiesOf('Poker Story', module).add('Table Animations', () => (
  <Story>
    <SpinnerStory/>
    {/*<WinnerStory/>*/}
    <DealerStory />
    <OpenCardsStory/>
    <CardsDealingStory/>
    <ChipsStory/>
  </Story>
))
