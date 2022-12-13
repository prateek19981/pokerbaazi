import React, { useRef, useState } from 'react'
import { View } from 'react-native'

import { CustomButton, CustomTabView, CustomText } from '@components'

import { Story } from '../../views'

import { styles } from './circular-tabs.styles'
import { colors } from '@theme'

const TabsBackground = [
  colors.palette.red,
  colors.palette.blue,
  colors.palette.green00,
  colors.palette.orange,
  colors.palette.yellow00
]

export const CircularTabsStory = () => {
  const tableTabViewRef = useRef(null)

  const [openTables, setOpenTables] = useState([0])

  const onActiveIndexChange = (index) => {
    console.log('onActiveIndexChange', index)
  }

  const onActiveScreenChange = (index) => {
    tableTabViewRef.current.setActiveTabIndex(index)
  }

  // const handleJoinSimilarTable = (index) => {
  //   console.log('handleJoinSimilarTable', index)
  // }

  const handleOpenTable = () => {
    setOpenTables([...openTables, openTables[openTables.length - 1] + 1])
  }

  const handleCloseTable = (index) => {
    openTables.splice(index, 1)
    setOpenTables([...openTables])
  }

  const renderTable = ({ item, index }) => {
    return (
      <View key={`${item}-${index}`} style={[styles.Container, { backgroundColor: TabsBackground[index] }]}>
        <CustomText style={styles.Text}>Screen - {item}</CustomText>
        <CustomButton
          type={'solid'}
          title={'Remove Tab'}
          onPress={() => handleCloseTable(index)}
          containerStyle={styles.Button}
          titleStyle={styles.ButtonTitle}
        />
      </View>
    )
  }

  const renderTabs = () => {
    return (
      <>
        <CustomButton
          type={'solid'}
          title={'Add New Tab'}
          onPress={handleOpenTable}
          containerStyle={styles.Button}
          titleStyle={styles.ButtonTitle}
        />
        <View style={styles.TabsContainer}>
          {openTables.map((item, index) => (
            <CustomButton
              type={'solid'}
              key={`tab-${item}`}
              title={`Tab ${item}`}
              onPress={() => onActiveScreenChange(index)}
              containerStyle={styles.ButtonTabs}
              titleStyle={styles.ButtonTitle}
            />
          ))}
        </View>
      </>
    )
  }

  const renderNonScrollableChildren = () => {
    return (
      <CustomTabView
        ref={tableTabViewRef}
        tabsData={openTables}
        renderScreen={renderTable}
        onActiveIndexChange={onActiveIndexChange}
        isCircular={true}
        renderTabs={renderTabs}
      />
    )
  }

  return <Story renderNonScrollableChildren={renderNonScrollableChildren} />
}
