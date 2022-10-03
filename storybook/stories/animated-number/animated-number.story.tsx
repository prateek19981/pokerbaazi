import React, { useState } from 'react'

import { AnimatedNumber, Button } from '@components'

import { Story, UseCase } from '../../views'
import { styles } from './animated-number.story.styles'

const VALUES = [1, 23, 345, 46789, 2931809, 2000, 5000, 987654321, '1,23,34,567.11']

export const AnimatedNumberStory = () => {

  const [value, setValue] = useState<number | string>(1000)

  return (
    <Story>
      <UseCase text="Animated Number">
        <AnimatedNumber
          value={value}
          height={60}
          numberStyle={styles.Number}
          containerStyle={styles.NumberContainer}
          duration={1000}
        />
        {
          VALUES.map(item => (
            <Button
              key={`${item}`}
              title={`${item}`}
              containerStyle={styles.Button}
              onPress={() => setValue(item)}
            />
          ))
        }
      </UseCase>
    </Story>
  )
}
