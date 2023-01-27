import React, { useCallback, useState } from 'react'
import { FlatList, View } from 'react-native'
import debounce from 'lodash/debounce'

import { useTheme } from '@theme'

import { Button } from '../rn-elements'
import { CustomText, CustomTextInput, CustomTouchableOpacity } from '../custom-native-components'
import { Icon } from '../icon'

import { makeStyles } from './search-list.style'

const ITEM_HEIGHT = 56

interface ListItem {
  label: string,
  value: string | number
}

interface SearchListProps {
  list: ListItem[],
  searchPlaceholder: string,
  onProceed: (selectedItem) => void
}

export const SearchList: React.FunctionComponent<SearchListProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { list, onProceed, searchPlaceholder } = props
  const [searchText, setSearchText] = useState('')
  const [searchedList, setSearchedList] = useState(list || [])
  const [selectedItem, setSelectedItem] = useState({ label: '' })

  const renderItem = useCallback(({ item }) => {
    const { label } = item
    return (
      <CustomTouchableOpacity style={styles.LabelContainer} onPress={() => { setSelectedItem(item) }}>
        <CustomText style={styles.LabelContainerText}>{label}</CustomText>
        {label === selectedItem?.label && (
          <Icon name={'tick-icon'} size={25} color={colors.palette.green00} />
        )}
      </CustomTouchableOpacity>
    )
  }, [selectedItem, isDark])

  const getItemLayout = useCallback((data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }, [ITEM_HEIGHT])

  const updateSearchedList = debounce((text) => {
    const filteredList = list.filter((item) => {
      return (item.label.toLowerCase()).includes(text.toLowerCase())
    })
    setSearchedList(filteredList)
  }, 250)

  const onChangeText = (text) => {
    setSearchText(text)
    updateSearchedList(text)
  }

  return (
    <View style={styles.Container}>
      <View style={styles.SearchBoxContainer}>
        <CustomTextInput value={searchText} style={styles.SearchInput} placeholder={searchPlaceholder} onChangeText={onChangeText} />
        <CustomTouchableOpacity onPress={() => { onChangeText('') }}>
          <Icon name={'header-cross-filled'} size={20} color={colors.palette.greyEB} />
        </CustomTouchableOpacity>
      </View>
      <FlatList
        data={searchedList}
        renderItem={renderItem}
        keyExtractor={(item, index) => `${index}`}
        getItemLayout={getItemLayout}
      />
      <View style={styles.ButtonContainer}>
        <Button
          title='Proceed'
          type='solid'
          raised={true}
          disabled={!selectedItem.label}
          buttonStyle={styles.Button}
          titleStyle={styles.ButtonText}
          onPress={() => { onProceed(selectedItem) }}
        />
      </View>
    </View>
  )
}
