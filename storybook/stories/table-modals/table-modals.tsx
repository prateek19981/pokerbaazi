import React, { FunctionComponent as Component, memo, useState } from 'react'
import { View } from 'react-native'
import { styles } from './table-modals.styles'

import { Button } from 'react-native-elements'

import {
  TableModalAddon,
  TableModalCommon,
  TableModalGameTableStats,
  TableModalMiniTourney,
  TableModalOpponent,
  TableModalRebuy,
  TableModalSettings,
  TableModalTheme,
  TableModalTopup,
  TableModalTourneyBreak,
  TableModalTourneyRebuy,
  TableModalTourney,
} from '../../../app/screens'

interface TableModalsProps {
  visible: boolean

  toggleModal: () => void
}

export const TableModals: Component<TableModalsProps> = memo(props => {
  const [showOpponentPopup, setOpponentPopup] = useState(false)
  const [showSelfPopup, setSelfPopup] = useState(false)
  const [showModalLayer, setModalLayer] = useState(false)
  const [showTopupPopup, setTopupPopup] = useState(false)
  const [showRebuyPopup, setRebuyPopup] = useState(false)
  const [showBreakPopup, setBreakPopup] = useState(false)
  const [showAddonPopup, setAddonPopup] = useState(false)
  const [showBlindPopup, setBlindPopup] = useState(false)
  const [showItmPopup, setItmPopup] = useState(false)
  const [showBountyPopup, setBountyPopup] = useState(false)
  const [showDoubleRebuyPopup, setDoubleRebuyPopup] = useState(false)
  const [showThemePopup, setThemePopup] = useState(false)
  const [showCommonPopup, setCommonPopup] = useState(false)
  const [showMiniLobbyPopup, setMiniLobbyPopup] = useState(false)
  const [showTableSettingsPopup, setTableSettingsPopup] = useState(false)
  const [showGameStats, setGameStats] = useState(false)

  return (
    <View style={styles.table}>
      <View style={{ opacity: showOpponentPopup ? 1 : 0 }}>
        <TableModalOpponent
          routeName={'Tourney'}
          keyName={'opponent'}
          visible={showOpponentPopup}
          toggleModal={() => {
            setOpponentPopup(!showOpponentPopup)
          }}
        />
      </View>
      <View style={{ opacity: showSelfPopup ? 1 : 0 }}>
        <TableModalOpponent
          routeName={'CashGame'}
          keyName={'self'}
          visible={showSelfPopup}
          toggleModal={() => setSelfPopup(!showSelfPopup)}
        />
      </View>
      <View style={{ opacity: showTopupPopup ? 1 : 0 }}>
        <TableModalTopup visible={showTopupPopup} toggleModal={() => setTopupPopup(!showTopupPopup)} />
      </View>
      <View style={{ opacity: showRebuyPopup ? 1 : 0 }}>
        <TableModalTourneyRebuy visible={showRebuyPopup} toggleModal={() => setRebuyPopup(!showRebuyPopup)} />
      </View>
      <View style={{ opacity: showBreakPopup ? 1 : 0 }}>
        <TableModalTourneyBreak
          addOnBreak={false}
          visible={showBreakPopup}
          toggleModal={() => setBreakPopup(!showBreakPopup)}
        />
      </View>
      <View style={{ opacity: showAddonPopup ? 1 : 0 }}>
        <TableModalAddon visible={showAddonPopup} toggleModal={() => setAddonPopup(!showAddonPopup)} />
      </View>
      <View style={{ opacity: showBlindPopup ? 1 : 0 }}>
        <TableModalTourney
          titleKey="Blind"
          blindStructure="Money"
          visible={showBlindPopup}
          toggleModal={() => setBlindPopup(!showBlindPopup)}
        />
      </View>
      <View style={{ opacity: showItmPopup ? 1 : 0 }}>
        <TableModalTourney
          titleKey="ITM"
          descriptiveText="LessThanEqualThree"
          visible={showItmPopup}
          toggleModal={() => setItmPopup(!showItmPopup)}
        />
      </View>
      <View style={{ opacity: showBountyPopup ? 1 : 0 }}>
        <TableModalTourney
          titleKey="ITM"
          tourneyBounty={true}
          visible={showBountyPopup}
          toggleModal={() => setBountyPopup(!showBountyPopup)}
        />
      </View>
      <View style={{ opacity: showDoubleRebuyPopup ? 1 : 0 }}>
        <TableModalRebuy
          routeKey="Double Re-buy"
          visible={showDoubleRebuyPopup}
          toggleModal={() => setDoubleRebuyPopup(!showDoubleRebuyPopup)}
        />
      </View>
      <View style={{ opacity: showCommonPopup ? 1 : 0 }}>
        <TableModalCommon visible={showCommonPopup} toggleModal={() => setCommonPopup(!showCommonPopup)} />
      </View>
      <View style={{ opacity: showThemePopup ? 1 : 0 }}>
        <TableModalTheme visible={showThemePopup} toggleModal={() => setThemePopup(!showThemePopup)} />
      </View>
      <View style={{ opacity: showMiniLobbyPopup ? 1 : 0 }}>
        <TableModalMiniTourney
          visible={showMiniLobbyPopup}
          toggleModal={() => setMiniLobbyPopup(!showMiniLobbyPopup)}
        />
      </View>
      <View style={{ opacity: showTableSettingsPopup ? 1 : 0 }}>
        <TableModalSettings
          visible={showTableSettingsPopup}
          toggleModal={() => setTableSettingsPopup(!showTableSettingsPopup)}
        />
      </View>
      <View style={{ opacity: showGameStats ? 1 : 0 }}>
        <TableModalGameTableStats visible={showGameStats} toggleModal={() => setGameStats(!showGameStats)} />
      </View>
      <View style={styles.MarkupContainer}>
        <Button
          title="Opponent"
          containerStyle={styles.MarkupButton}
          onPress={() => {
            setModalLayer(false)
            setOpponentPopup(true)
          }}
        />
        <Button
          title="Self"
          containerStyle={styles.MarkupButton}
          onPress={() => {
            setModalLayer(false)
            setSelfPopup(true)
          }}
        />
        <Button
          title="Topup"
          containerStyle={styles.MarkupButton}
          onPress={() => {
            setModalLayer(false)
            setTopupPopup(true)
          }}
        />
        <Button
          title="Normal Rebuy"
          containerStyle={styles.MarkupButton}
          onPress={() => {
            setModalLayer(false)
            setRebuyPopup(true)
          }}
        />
        <Button
          title="Break"
          containerStyle={styles.MarkupButton}
          onPress={() => {
            setModalLayer(false)
            setBreakPopup(true)
          }}
        />
        <Button
          title="Addon"
          containerStyle={styles.MarkupButton}
          onPress={() => {
            setModalLayer(false)
            setAddonPopup(true)
          }}
        />
        <Button
          title="Blind"
          containerStyle={styles.MarkupButton}
          onPress={() => {
            setModalLayer(false)
            setBlindPopup(true)
          }}
        />
        <Button
          title="ITM"
          containerStyle={styles.MarkupButton}
          onPress={() => {
            setModalLayer(false)
            setItmPopup(true)
          }}
        />
        <Button
          title="Bounty"
          containerStyle={styles.MarkupButton}
          onPress={() => {
            setModalLayer(false)
            setBountyPopup(true)
          }}
        />
        <Button
          title="Double Rebuy"
          containerStyle={styles.MarkupButton}
          onPress={() => {
            setModalLayer(false)
            setDoubleRebuyPopup(true)
          }}
        />
        <Button
          title="Theme"
          containerStyle={styles.MarkupButton}
          onPress={() => {
            setModalLayer(false)
            setThemePopup(true)
          }}
        />
        <Button
          title="Common Popup"
          containerStyle={styles.MarkupButton}
          onPress={() => {
            setModalLayer(false)
            setCommonPopup(true)
          }}
        />
        <Button
          title="Mini Lobby"
          containerStyle={styles.MarkupButton}
          onPress={() => {
            setModalLayer(false)
            setMiniLobbyPopup(true)
          }}
        />
        <Button
          title="Settings"
          containerStyle={styles.MarkupButton}
          onPress={() => {
            setModalLayer(false)
            setTableSettingsPopup(true)
          }}
        />
        <Button
          title="Game Stats"
          containerStyle={styles.MarkupButton}
          onPress={() => {
            setModalLayer(false)
            setGameStats(true)
          }}
        />
      </View>
    </View>
  )
})
