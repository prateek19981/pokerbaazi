import * as React from 'react'
import { useEffect, useRef } from 'react'
import { InteractionManager, View } from 'react-native'

import { observer } from 'mobx-react-lite'
import { ScreenHeader } from '../../components'

import { styles } from './main-tourneys.styles'
import { colors, fonts } from '../../theme'

import MyTickets from './assets/my-tickets.svg'
import RegisteredTourneys from './assets/registered-tourneys.svg'
import LeaderBoards from './assets/leader-boards.svg'
import QuestionIcon from './assets/question-icon.svg'
import WalletIcon from './assets/wallet-icon.svg'
import Ellipsis from './assets/ellipsis.svg'
import BackIcon from './assets/back-icon.svg'

import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs'
import { Device } from '../../utils'

import { useStores } from '../../models'
import {
  FilterButtons,
  Tabs,
  TabAll,
  TabNps,
  TabSatellites,
  TabPpl,
} from './components'

const Tab = createMaterialTopTabNavigator()

export interface MainTourneyProps {
  navigation: any
}

const customProps = {
  title: 'Tournaments',
  arrowImg: BackIcon,
  headerIcon1: QuestionIcon,
  headerIcon2: WalletIcon,
  headerIcon3: Ellipsis,
  dropDownIcon1: MyTickets,
  dropDownIcon2: RegisteredTourneys,
  dropDownIcon3: LeaderBoards,
  dropDownIcon4: LeaderBoards,
  dropDownIcon5: LeaderBoards,
  dropDownText1: 'My Tickets',
  dropDownText2: 'Registered Tourneys',
  dropDownText3: 'Leaderboards',
  dropDownText4: 'Tutorial',
  dropDownText5: 'How to play tournaments',
  dropDownHeight: 209,
  dropDownWidth: 213,
}

export const MainTourneys: React.FunctionComponent<MainTourneyProps> = observer(props => {
  const unsubscribe = useRef(null)
  const store = useStores()

  const { subscribe } = store.TourneyStore.tourney

  // NOTE: These values are consistent with YouTube
  // header/footer, this is approved by Avneet. Do
  // not change.
  const width = Device.screenWidth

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
  }, [])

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
    <View style={[styles.Root, styles.RootPosition]}>
      <ScreenHeader
        title={customProps.title}
        showTitleDropDown
        // rightComponent={getRightComponent()}
      />
      <Tab.Navigator
        initialLayout={{ width: width, height: 100 }}
        tabBar={props => <Tabs {...props} />}
      >
        <Tab.Screen name="All" component={TabAll}/>
        <Tab.Screen name="Satellites" component={TabSatellites}/>
        <Tab.Screen name="Nps" component={TabNps}/>
        <Tab.Screen name="Ppl" component={TabPpl}/>
      </Tab.Navigator>
    </View>
  )
})
