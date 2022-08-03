import React, { useState, useEffect, useRef } from 'react'
import { ScrollView, View, Text, TouchableOpacity, Dimensions } from 'react-native'

import { styles } from './circular-tabs.styles'

const width = Dimensions.get('window').width

export const CircularTabs = (props) => {
  const { onJoinSimilarPress, tabsData, renderScreen } = props
  const screenScroll = useRef()

  const offsetScreens = tabsData.length > 4 ? 1 : 0 // 1 for 5 tabs or more otherwise 0

  const indexOffset = offsetScreens > 0 ? 0 : 1

  const [selectedTab, setSelectedTab] = useState({
    index: 0,
    id: 1,
    name: 'First',
  })

  const [tabs, setTabs] = useState(tabsData)
  const [screens, setScreens] = useState(tabsData)
  const [prevOffset, setPrevOffset] = useState(0)
  const [scrollEnabled, setScrollEnabled] = useState(true)

  const doubleArray = (arr, arrLen) => {
    // Create an auxiliary array of twice size.
    const b = Array((arrLen > 1 ? 2 : 3) * arrLen)

    // Copy a to b two times
    for (let i = 0; i < arrLen; i++) {
      if (arrLen > 1) b[i] = b[arrLen + i] = arr[i]
      else b[i] = b[arrLen + i] = b[2 * arrLen + i] = arr[i]
    }

    return b
  }

  const manageScreens = (screens, screensLength, index) => {
    const dualScreens = doubleArray(screens, screensLength)

    // print from midIndex.
    const newScreens = []
    const midIndex = (index + screensLength - offsetScreens - indexOffset) % screensLength

    for (let i = midIndex; i <= offsetScreens + 2 + midIndex; i++)
      newScreens.push({
        ...dualScreens[i],
        id: dualScreens[i].id + '-' + i + '-' + dualScreens[i].name,
      })

    setScreens([...newScreens])
  }

  const manageTabs = (array, arrLength, index) => {
    const dualTabs = doubleArray(array, arrLength)

    // print from midIndex.
    const newTabs = []
    const midIndex =
      index - offsetScreens > 0
        ? index - offsetScreens - 1
        : index > 1
          ? index - offsetScreens
          : index >= 0
            ? arrLength + index - offsetScreens - 1
            : 0

    for (let i = midIndex; i < arrLength + midIndex; i++) newTabs.push(dualTabs[i])

    setTabs([...newTabs])
  }

  useEffect(() => {
    manageScreens(tabsData, tabsData.length, 0)
    manageTabs(tabsData, tabsData.length, 0)
    if (tabsData.length > 0) setSelectedTab({ index: 0, ...tabsData[0] })
  }, [JSON.stringify(tabsData)])

  useEffect(() => {
    screenScroll.current?.scrollTo({
      x: width,
      animated: false,
    })
    setScrollEnabled(tabsData.length !== 1)
  }, [screens])

  const tabsLength = tabs.length < 3 ? tabs.length : 3

  return (
    <>
      <TouchableOpacity onPress={onJoinSimilarPress} activeOpacity={0.7} style={styles.addSimilar}>
        <Text style={styles.addSimilarText}>Add similar</Text>
      </TouchableOpacity>
      <View>
        <ScrollView
          style={styles.tabs}
          contentContainerStyle={styles.tabsContent}
          horizontal
          showsHorizontalScrollIndicator={false}
        >
          {tabs.slice(0, tabsLength).map((tab, index) => (
            <TouchableOpacity
              style={[styles.tabView, selectedTab.id === tab.id && styles.selectedTabView]}
              activeOpacity={0.8}
              onPress={() => {
                setSelectedTab({ index, ...tab })
                manageTabs(tabs, tabs.length, index)
                manageScreens(tabs, tabs.length, index)
              }}
              key={tab.id}
            >
              <Text style={[styles.tabText, selectedTab.id === tab.id && styles.selectedTabText]}>{tab.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        <ScrollView
          ref={screenScroll}
          style={styles.scroll}
          scrollEnabled={scrollEnabled}
          horizontal
          snapToInterval={width}
          disableIntervalMomentum
          keyboardDismissMode="on-drag"
          onScrollBeginDrag={({ nativeEvent }) => setPrevOffset(nativeEvent.contentOffset.x)}
          onScrollEndDrag={() => setScrollEnabled(false)}
          onMomentumScrollEnd={({ nativeEvent }) => {
            if (prevOffset === nativeEvent.contentOffset.x) {
              console.log('swipe did not occur')
              setScrollEnabled(true)
              return
            }

            const showPrev = prevOffset > nativeEvent.contentOffset.x

            const theIndex = showPrev
              ? (selectedTab.index + tabsData.length - 1) % tabsData.length
              : (selectedTab.index + tabsData.length + 1) % tabsData.length

            const bigTabs = doubleArray(tabsData, tabsData.length)

            const newObj = {
              index: theIndex,
              id: bigTabs[theIndex].id,
              name: bigTabs[theIndex].name,
            }

            setSelectedTab(newObj)
            manageTabs(tabsData, tabsData.length, theIndex)

            manageScreens(tabsData, tabsData.length, theIndex)
            setScrollEnabled(true)
          }}
          decelerationRate="fast"
        >
          {
            tabsData.map((tab, index) => renderScreen ? renderScreen(index % tabsData.length) : null)
          }
        </ScrollView>
      </View>
    </>
  )
}
