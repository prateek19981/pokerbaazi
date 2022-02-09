import React, { useCallback, useState } from 'react'
import { FlatList, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { colors, Icon, useTheme } from '@theme'
import debounce from 'lodash/debounce'
import { makeStyles } from './search-list.style'
import { Button } from '../rn-elements'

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
      <TouchableOpacity style={styles.LabelContainer} onPress={() => { setSelectedItem(item) }}>
        <Text style={styles.LabelContainerText}>{label}</Text>
        {label === selectedItem?.label && (
          <Icon name={'tick-icon'} size={25} color={colors.palette.green00} />
        )}
      </TouchableOpacity>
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
        <TextInput value={searchText} style={styles.SearchInput} placeholder={searchPlaceholder} onChangeText={onChangeText} />
        <TouchableOpacity onPress={() => { onChangeText('') }}>
          <Icon name={'header-cross-filled'} size={20} color={colors.palette.greyEB} />
        </TouchableOpacity>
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
