import * as React from 'react'
import { FunctionComponent, useEffect, useState } from 'react'
import { useNavigation } from '@react-navigation/native'
import { Text, TouchableOpacity, View } from 'react-native'
import { Header } from 'react-native-elements'

import { HeaderIcon } from '../../components'
// import { LobbyReconnectingLoader, AvatarIcon, HeaderIcon } from '../../components'

import { List, FilterButtons } from './components'
import styles from './lobby-cash-games.styles'

import MyTickets from './assets/my-tickets.svg'
import RegisteredTourneys from './assets/registered-tourneys.svg'
import LeaderBoards from './assets/leader-boards.svg'
import QuestionIcon from './assets/question-icon.svg'
import WalletIcon from './assets/wallet-icon.svg'
import Ellipsis from './assets/ellipsis.svg'
import BackIcon from './assets/back-icon.svg'

const buttonActiveOpacity = 0.6

export interface LobbyCashGamesProps {
}

const customProps = {
  title: 'Cash Games',
  arrowImg: BackIcon,
  headerIcon1: QuestionIcon,
  headerIcon2: WalletIcon,
  headerIcon3: Ellipsis,
  dropDownIcon1: MyTickets,
  dropDownIcon2: RegisteredTourneys,
  dropDownIcon3: LeaderBoards,
  dropDownIcon4: LeaderBoards,
  dropDownIcon5: LeaderBoards,
  dropDownText1: 'Item1',
  dropDownText2: 'Item2',
  dropDownText3: 'Item3',
  dropDownText4: 'Item4',
  dropDownText5: 'Item5',
  dropDownHeight: 209,
  dropDownWidth: 213,
}

export const LobbyCashGamesScreen: FunctionComponent<LobbyCashGamesProps> = () => {
  const [showTooltip, setTooltip] = useState(false)
  const [isShowReconnectingLoader] = useState(false)

  const navigation = useNavigation()

  const getLeftComponent = () => (
    <HeaderIcon
      onPress={() => navigation.goBack()}
      icon="back"
      style={styles.IconBack}
    />
  )

  const getRightComponent = () => (
    <View style={styles.HeaderRight}>
      <HeaderIcon icon="wallet" style={styles.Icon}/>
      <HeaderIcon icon="more" style={styles.Icon}/>
    </View>
  )

  const getCenterComponent = () => (
    <TouchableOpacity
      style={styles.BlurModalButton}
      onPress={() => console.log('open navigation screen')}
    >
      <Text style={styles.TitleText}>{customProps.title}</Text>
      <View style={styles.HeaderTextTriangle}/>
    </TouchableOpacity>
  )

  return (
    <View style={styles.MainContainer}>
      <Header
        containerStyle={styles.Header}
        leftComponent={getLeftComponent()}
        centerComponent={getCenterComponent()}
        rightComponent={getRightComponent()}
      />
      <FilterButtons />
      {/* <View
        style={styles.ModalContainer}
      >
        <View style={styles.ModalContent}>
          <View style={styles.Triangle}/>
          <View
            style={[
              styles.DropDownParentView,
              {
                height: customProps.dropDownHeight,
                width: customProps.dropDownWidth,
              },
            ]}
          >
            <TouchableOpacity activeOpacity={buttonActiveOpacity} style={styles.DropDownChildView}>
              <customProps.dropDownIcon1 style={styles.DropDownIcon}/>
              <Text style={styles.DropDownText}>{customProps.dropDownText1}</Text>
            </TouchableOpacity>
            <TouchableOpacity activeOpacity={buttonActiveOpacity} style={styles.DropDownChildView}>
              <customProps.dropDownIcon2 style={styles.DropDownIcon}/>
              <Text style={styles.DropDownText}>{customProps.dropDownText2}</Text>
            </TouchableOpacity>
            <TouchableOpacity activeOpacity={buttonActiveOpacity} style={styles.DropDownChildView}>
              <customProps.dropDownIcon3 style={styles.DropDownIcon}/>
              <Text style={styles.DropDownText}>{customProps.dropDownText3}</Text>
            </TouchableOpacity>

            <TouchableOpacity activeOpacity={buttonActiveOpacity} style={styles.DropDownChildView}>
              <customProps.dropDownIcon4 style={styles.DropDownIcon}/>
              <Text style={styles.DropDownText}>{customProps.dropDownText4}</Text>
            </TouchableOpacity>
            <TouchableOpacity activeOpacity={buttonActiveOpacity} style={styles.DropDownChildView}>
              <customProps.dropDownIcon5 style={styles.DropDownIcon}/>
              <Text style={styles.DropDownText}>{customProps.dropDownText5}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View> */}
      <View style={styles.ListContainer}>
        <List showModal={false} connected={true}/>
      </View>
      {/* {isShowReconnectingLoader && <LobbyReconnectingLoader visible={false}/>} */}
    </View>
  )
}
