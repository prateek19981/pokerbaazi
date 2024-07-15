import React from 'react'
import { ScrollView } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { CustomButton } from '@components'

import { UseCase } from '../../views'
import { styles } from './table-animations.styles.ts'

const BUTTONS = [
  { title: 'Texas Holdem', numberOfCards: 2, numberOfSeats: [2, 3, 4, 5, 6, 7, 8] },
  { title: 'Super Holdem', numberOfCards: 3, numberOfSeats: [2, 3, 4, 5, 6, 7, 8] },
  { title: 'PLO4', numberOfCards: 4, numberOfSeats: [2, 3, 4, 5, 6, 7, 8] },
  { title: 'PLO5', numberOfCards: 5, numberOfSeats: [2, 3, 4, 5, 6, 7, 8] },
  { title: 'PLO6', numberOfCards: 6, numberOfSeats: [2, 3, 4, 5, 6, 7, 8] },
]
export const TableAnimationsConfigStory = () => {

  const navigation = useNavigation()
  const openAnimationStory = (numberOfSeats: number, numberOfCards: number) => {
    navigation.navigate('TableAnimationStory', { numberOfSeats, numberOfCards })
  }

  return (
    <ScrollView>
      {
        BUTTONS.map(({ title, numberOfCards, numberOfSeats }) => (
          <>
            <UseCase text={title} style={styles.ConfigContainer}>
              {
                numberOfSeats.map(seats => {
                  return (
                    <CustomButton
                      key={`${seats}-players-${numberOfCards}-cards`}
                      type={'solid'}
                      title={`${seats} Players`}
                      titleStyle={styles.TableButtonTitle}
                      onPress={() => openAnimationStory(seats, numberOfCards)}
                      style={styles.Button}
                      containerStyle={styles.ConfigButtonContainer}
                    />
                  )
                })
              }
          </UseCase>
        </>
        ))
      }
    </ScrollView>
  )
}
