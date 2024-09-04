import React, { JSX, useRef, useState } from 'react'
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

export const CircularTabsStory = (): JSX.Element => {
  const tableTabViewRef = useRef<any>(null)

  const [openTables, setOpenTables] = useState([0])

  const onActiveIndexChange = (index: number): void => {
    console.log('onActiveIndexChange', index)
  }

  const onActiveScreenChange = (index: number): void => {
    tableTabViewRef.current?.setActiveTabIndex(index)
  }

  // const handleJoinSimilarTable = (index) => {
  //   console.log('handleJoinSimilarTable', index)
  // }

  const handleOpenTable = (): void => {
    setOpenTables([...openTables, openTables[openTables.length - 1] + 1])
  }

  const handleCloseTable = (index: number): void => {
    openTables.splice(index, 1)
    setOpenTables([...openTables])
  }

  const renderTable = ({ item, index }): JSX.Element => (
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

  const renderTabs = (): JSX.Element => (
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

  return (
    <Story isScrollable={false}>
      <CustomTabView
        ref={tableTabViewRef}
        tabsData={openTables}
        renderScreen={renderTable}
        onActiveIndexChange={onActiveIndexChange}
        isCircular={true}
        renderTabs={renderTabs}
      />
    </Story>
  )
}
