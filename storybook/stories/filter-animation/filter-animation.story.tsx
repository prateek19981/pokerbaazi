import * as React from 'react'
import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../views'
import { AnimatedList } from '@app/components'
import { Text, View } from 'react-native'
import { colors } from '@app/theme'
import { Button } from 'react-native-elements'
import { useState } from 'react'

declare const module

const ITEM_HEIGHT = 75
let LIST_ITEMS = 10

const initialList = new Array(LIST_ITEMS).fill(0).map((item, index) => ({ id: index + '' }))
storiesOf('Poker Story', module).add('Filter Animation', () => {
  const [list, setList] = useState(initialList)

  const filterEnabled = list.length < initialList.length
  const toggleFilter = () => {
    if(filterEnabled){
      setList(initialList)
    }else{
      setList(initialList.filter((item, index) => index % 2 == 0))
    }
  }

  const renderListItem = ({ item }) => {
    return (
      <View
        style={{
          height: ITEM_HEIGHT,
          alignItems: 'center',
          justifyContent: 'center',
          marginVertical: 10,
          backgroundColor: colors.palette.grey9A,
        }}
      >
        <Text>{item.id} - Tap to remove</Text>
      </View>
    )
  }
  return (
    <Story>
      <UseCase text="Filter Animation" style={{ paddingHorizontal: 0, height: '90%' }}>
        <Button
          title={filterEnabled ? 'Remove Filter' : 'Apply Filter'}
          containerStyle={{ alignSelf: 'center', width: 200 }}
          onPress={toggleFilter}
        />
        <AnimatedList
          isEmptyList={!list.length}
          shouldAnimate={!!list.length}
          itemHeight={ITEM_HEIGHT}
          layoutMargin={12}
          data={list}
          bounces={true}
          overScrollMode={'always'}
          renderItem={renderListItem}
          ListEmptyComponent={<Text>No tables match your filter criteria.</Text>}
        />
      </UseCase>
    </Story>
  )
})
