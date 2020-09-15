import * as React from 'react'
import { useEffect, useRef } from 'react'
import { InteractionManager, View } from 'react-native'

import { observer } from 'mobx-react-lite'
import { ScreenHeader } from '../../components'

import { styles } from './home-tourneys.styles'

import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { Device } from '@utils'

import { useStores } from '@models'
import { TabAll, TabNps, TabPpl, Tabs, TabSatellites } from './components'

const Tab = createMaterialTopTabNavigator()

export interface MainTourneyProps {
  navigation: any
}

const customProps = {
  title: 'Tournaments',
  arrowImg: 'header-back',
  headerIcon1: 'header-question',
  headerIcon2: 'header-wallet',
  headerIcon3: 'header-more',
  dropDownIcon1: 'my-tickets',
  dropDownIcon2: 'registered-tourneys',
  dropDownIcon3: 'leader-boards',
  dropDownIcon4: 'leader-boards',
  dropDownIcon5: 'leader-boards',
  dropDownText1: 'My Tickets',
  dropDownText2: 'Registered Tourneys',
  dropDownText3: 'Leaderboards',
  dropDownText4: 'Tutorial',
  dropDownText5: 'How to play tournaments',
  dropDownHeight: 209,
  dropDownWidth: 213,
}

export const HomeTourneys: React.FunctionComponent<MainTourneyProps> = observer(props => {
  const unsubscribe = useRef(null)
  const store = useStores()

  const { subscribe, clearList } = store.HomeTourneysList

  // NOTE: These values are consistent with YouTube
  // header/footer, this is approved by Avneet. Do
  // not change.
  const width = Device.screenWidth

  useEffect(() => {
    return () => {
      clearList()
    }
  }, [clearList])

  useEffect(() => {
    const task = InteractionManager.runAfterInteractions(async () => {
      unsubscribe.current = await subscribe()
    })

    return () => {
      task.cancel()
      if (unsubscribe.current) {
        unsubscribe.current()
      }
    }
  }, [subscribe])

  // const getRightComponent = () => (
  //   <>
  //     <TouchableOpacity
  //       activeOpacity={0.6}
  //       style={styles.IconStyle}
  //       hitSlop={{ top: 4, bottom: 4, left: 4, right: 4 }}
  //     >
  //       <customProps.headerIcon2/>
  //     </TouchableOpacity>
  //     <TouchableOpacity
  //       activeOpacity={0.6}
  //       onPress={infoActionMethod}
  //       style={styles.IconStyle}
  //       hitSlop={{ top: 4, bottom: 4, left: 4, right: 4 }}
  //     >
  //       <customProps.headerIcon3/>
  //     </TouchableOpacity>
  //   </>
  // )

  return (
    <View style={styles.Container}>
      <ScreenHeader
        title={customProps.title}
        showTitleDropDown
        // rightComponent={getRightComponent()}
      />
      <Tab.Navigator lazy={true} initialLayout={{ width: width, height: 100 }} tabBar={props => <Tabs {...props} />}>
        <Tab.Screen name="All" component={TabAll} />
        <Tab.Screen name="Satellites" component={TabSatellites} />
        <Tab.Screen name="Nps" component={TabNps} />
        <Tab.Screen name="Ppl" component={TabPpl} />
      </Tab.Navigator>
    </View>
  )
})
