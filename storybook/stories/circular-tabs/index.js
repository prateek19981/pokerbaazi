import React, { useState, useEffect, useRef } from 'react'
import { ScrollView, StyleSheet, View, Text, TouchableOpacity, Dimensions } from 'react-native'
import PropTypes from 'prop-types'

const width = Dimensions.get('window').width

const CircularTabs = ({ setTabsData, tabsData }) => {
  const screenScroll = useRef()

  const offsetScreens = tabsData.length > 4 ? 1 : 0 // 1 for 5 tabs or more otherwise 0

  const addSimilar = () => {
    setTabsData((init) => [...init, { id: tabsData.length, name: 'Added #' + tabsData.length, color: 'blue' }])
  }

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
    let b = Array((arrLen > 1 ? 2 : 3) * arrLen)

    // Copy a to b two times
    for (let i = 0; i < arrLen; i++) {
      if (arrLen > 1) b[i] = b[arrLen + i] = arr[i]
      else b[i] = b[arrLen + i] = b[2 * arrLen + i] = arr[i]
    }

    return b
  }

  const manageScreens = (screens, screensLength, index) => {
    let dualScreens = doubleArray(screens, screensLength)

    // print from midIndex.
    let newScreens = []
    const midIndex = (index + screensLength - offsetScreens - indexOffset) % screensLength

    for (let i = midIndex; i <= offsetScreens + 2 + midIndex; i++)
      newScreens.push({
        ...dualScreens[i],
        id: dualScreens[i].id + '-' + i + '-' + dualScreens[i].name,
      })

    setScreens([...newScreens])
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
    } )
    setScrollEnabled(tabsData.length === 1 ? false : true)
  }, [screens])

  const manageTabs = (array, arrLength, index) => {
    let dualTabs = doubleArray(array, arrLength)

    // print from midIndex.
    let newTabs = []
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

  const tabsLength = tabs.length < 3 ? tabs.length : 3

  return (
    <>
      <TouchableOpacity onPress={addSimilar} activeOpacity={0.7} style={styles.addSimilar}>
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

            let bigTabs = doubleArray(tabsData, tabsData.length)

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
          {screens.map((tab) => (
            <View key={tab.id} style={[styles.view, { backgroundColor: tab.color }]}>
              <Text style={styles.tabText}>{tab.name}</Text>
            </View>
          ))}
        </ScrollView>
      </View>
    </>
  )
}

CircularTabs.defaultProps = {
  setTabsData: () => {},
  tabsData: [],
}

CircularTabs.propTypes = {
  setTabsData: PropTypes.func.isRequired,
  tabsData: PropTypes.array.isRequired,
}

const styles = StyleSheet.create({
  addSimilar: {
    marginVertical: 10,
    backgroundColor: 'grey',
    padding: 10,
    borderRadius: 10,
  },
  addSimilarText: {
    color: 'white',
  },
  scroll: {
    height: '100%',
  },
  view: {
    flex: 1,
    width: width,
    borderWidth: 5,
    borderColor: 'red'
  },
  container: {
    flex: 1,
    paddingTop: 50,
    alignItems: 'center',
  },
  headText: {
    fontSize: 30,
    fontWeight: '700',
  },
  tabs: {
    marginVertical: 10,
    paddingVertical: 10,
    alignSelf: 'stretch',
  },
  tabsContent: {
    flexGrow: 1,
    justifyContent: 'center',
    height: 60,
  },
  tabView: {
    padding: 10,
    borderRadius: 10,
    borderColor: 'aliceblue',
    shadowColor: 'blue',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.8,
    shadowRadius: 4,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedTabView: {
    backgroundColor: '#0f0f0f',
  },
  tabText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#0f0f0f',
    padding: 5,
  },
  selectedTabText: {
    color: 'aliceblue',
  },
  mainScroll: {
    width: '100%',
  },
  viewText: {
    fontSize: 20,
    marginVertical: 20,
  },
  mainSwipe: {
    width: '100%',
    alignItems: 'center',
  },
})

export default CircularTabs
