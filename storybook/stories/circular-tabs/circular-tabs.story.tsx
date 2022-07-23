import React, { useState } from 'react'
import { storiesOf } from '@storybook/react-native'

import CircularTabs from './index'

storiesOf( 'Circular Tabs', module ).add( 'Circular Tabs', () => {
  const [tabs, setTabs] = useState([])

  const circularTabsProp = {
    tabsData: tabs,
    setTabsData: setTabs,
  }

  return <CircularTabs {...circularTabsProp} />
})
