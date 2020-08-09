import React, { FunctionComponent as Component, memo, useState } from 'react'
import { Text, View } from 'react-native'
// import { useNavigation } from "@react-navigation/native"
// import { useStores } from "../models"
import { styles } from './table-modals.styles'

import { ModalAddon } from './../../../app/components/modal-addon/modal-addon'
import { ModalCommon } from './../../../app/components/modal-common/modal-common'
import { ModalMiniTournament } from './../../../app/components/modal-mini-tournament/modal-mini-tournament'
import { ModalOpponent } from './../../../app/components/modal-opponent/modal-opponent'
import { ModalRebuy } from './../../../app/components/modal-rebuy/modal-rebuy'
import { ModalTheme } from './../../../app/components/modal-theme/modal-theme'
import { ModalTopup } from './../../../app/components/modal-topup/modal-topup'
import { ModalTournamentBreak } from './../../../app/components/modal-tournament-break/modal-tournament-break'
import { ModalTournamentRebuy } from './../../../app/components/modal-tournament-rebuy/modal-tournament-rebuy'
import { ModalTourney } from './../../../app/components/modal-tourney/modal-tourney'
import { ModalTableSettings } from './../../../app/components/modal-table-settings/modal-table-settings'
import { ModalGameTableStats } from './../../../app/components/modal-game-table-stats/modal-game-table-stats'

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
        <ModalOpponent
          routeName={'Tournament'}
          keyName={'opponent'}
          visible={showOpponentPopup}
          toggleModal={() => {
            setOpponentPopup(!showOpponentPopup)
          }}
        />
      </View>
      <View style={{ opacity: showSelfPopup ? 1 : 0 }}>
        <ModalOpponent
          routeName={'CashGame'}
          keyName={'self'}
          visible={showSelfPopup}
          toggleModal={() => setSelfPopup(!showSelfPopup)}
        />
      </View>
      <View style={{ opacity: showTopupPopup ? 1 : 0 }}>
        <ModalTopup
          visible={showTopupPopup}
          toggleModal={() => setTopupPopup(!showTopupPopup)}
        />
      </View>
      <View style={{ opacity: showRebuyPopup ? 1 : 0 }}>
        <ModalTournamentRebuy
          visible={showRebuyPopup}
          toggleModal={() => setRebuyPopup(!showRebuyPopup)}
        />
      </View>
      <View style={{ opacity: showBreakPopup ? 1 : 0 }}>
        <ModalTournamentBreak
          addOnBreak={false}
          visible={showBreakPopup}
          toggleModal={() => setBreakPopup(!showBreakPopup)}
        />
      </View>
      <View style={{ opacity: showAddonPopup ? 1 : 0 }}>
        <ModalAddon
          visible={showAddonPopup}
          toggleModal={() => setAddonPopup(!showAddonPopup)}
        />
      </View>
      <View style={{ opacity: showBlindPopup ? 1 : 0 }}>
        <ModalTourney
          titleKey="Blind"
          blindStructure="Money"
          visible={showBlindPopup}
          toggleModal={() => setBlindPopup(!showBlindPopup)}
        />
      </View>
      <View style={{ opacity: showItmPopup ? 1 : 0 }}>
        <ModalTourney
          titleKey="ITM"
          descriptiveText="LessThanEqualThree"
          visible={showItmPopup}
          toggleModal={() => setItmPopup(!showItmPopup)}
        />
      </View>
      <View style={{ opacity: showBountyPopup ? 1 : 0 }}>
        <ModalTourney
          titleKey="ITM"
          tourneyBounty={true}
          visible={showBountyPopup}
          toggleModal={() => setBountyPopup(!showBountyPopup)}
        />
      </View>
      <View style={{ opacity: showDoubleRebuyPopup ? 1 : 0 }}>
        <ModalRebuy
          routeKey="Double Re-buy"
          visible={showDoubleRebuyPopup}
          toggleModal={() => setDoubleRebuyPopup(!showDoubleRebuyPopup)}
        />
      </View>
      <View style={{ opacity: showCommonPopup ? 1 : 0 }}>
        <ModalCommon
          visible={showCommonPopup}
          toggleModal={() => setCommonPopup(!showCommonPopup)}
        />
      </View>
      <View style={{ opacity: showThemePopup ? 1 : 0 }}>
        <ModalTheme
          visible={showThemePopup}
          toggleModal={() => setThemePopup(!showThemePopup)}
        />
      </View>
      <View style={{ opacity: showMiniLobbyPopup ? 1 : 0 }}>
        <ModalMiniTournament
          visible={showMiniLobbyPopup}
          toggleModal={() => setMiniLobbyPopup(!showMiniLobbyPopup)}
        />
      </View>
      <View style={{ opacity: showTableSettingsPopup ? 1 : 0 }}>
        <ModalTableSettings
          visible={showTableSettingsPopup}
          toggleModal={() => setTableSettingsPopup(!showTableSettingsPopup)}
        />
      </View>
      <View style={{ opacity: showGameStats ? 1 : 0 }}>
        <ModalGameTableStats
          visible={showGameStats}
          toggleModal={() => setGameStats(!showGameStats)}
        />
      </View>
      <View style={styles.MarkupContainer}>
        <Text style={styles.MarkupButton} onPress={() => { setModalLayer(false); setOpponentPopup(true) }}>Opponent</Text>
        <Text style={styles.MarkupButton} onPress={() => { setModalLayer(false); setSelfPopup(true) }}>Self</Text>
        <Text style={styles.MarkupButton} onPress={() => { setModalLayer(false); setTopupPopup(true) }}>Topup</Text>
        <Text style={styles.MarkupButton} onPress={() => { setModalLayer(false); setRebuyPopup(true) }}>Rebuy</Text>
        <Text style={styles.MarkupButton} onPress={() => { setModalLayer(false); setBreakPopup(true) }}>Break</Text>
        <Text style={styles.MarkupButton} onPress={() => { setModalLayer(false); setAddonPopup(true) }}>Addon</Text>
        <Text style={styles.MarkupButton} onPress={() => { setModalLayer(false); setBlindPopup(true) }}>Blind</Text>
        <Text style={styles.MarkupButton} onPress={() => { setModalLayer(false); setItmPopup(true) }}>ITM</Text>
        <Text style={styles.MarkupButton} onPress={() => { setModalLayer(false); setBountyPopup(true) }}>Bounty</Text>
        <Text style={styles.MarkupButton} onPress={() => { setModalLayer(false); setDoubleRebuyPopup(true) }}>Rebuy</Text>
        <Text style={styles.MarkupButton} onPress={() => { setModalLayer(false); setThemePopup(true) }}>Theme</Text>
        <Text style={styles.MarkupButton} onPress={() => { setModalLayer(false); setCommonPopup(true) }}>Common Popup</Text>
        <Text style={styles.MarkupButton} onPress={() => { setModalLayer(false); setMiniLobbyPopup(true) }}>Mini Lobby</Text>
        <Text style={styles.MarkupButton} onPress={() => { setModalLayer(false); setTableSettingsPopup(true) }}>Settings</Text>
        <Text style={styles.MarkupButton} onPress={() => { setModalLayer(false); setGameStats(true) }}>Game Stats</Text>
      </View>
    </View>
  )
},
)
