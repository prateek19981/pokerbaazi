import React, { FunctionComponent as Component, useCallback, useRef, useState } from "react";
import { observer } from "mobx-react-lite";
import { View, Text, Image, TouchableOpacity, TextInput, ScrollView } from "react-native";
// import { useNavigation } from "@react-navigation/native"
import Modal from "react-native-modal";
// import { useStores } from "../models"
import { styles } from "./all-game-modals.styles";
import { debounce } from "lodash";
// import {
//   GameTableRebuyMarkup,
//   GameTableTourneyMarkup,
//   OpponentPopup,
//   TournamentBreak,
// } from '../../../../components'
// import {
//   GameTableAddonPopupScreen,
//   GameTableCommonPopup,
//   GameTableRebuyPopupScreen,
//   GameTableThemePopupScreen,
//   GameTableTopUpPopupScreen,
//   MiniTournamentLobby,
// } from '../../../index'

// import {
//   AddonModal,
//   CommonModal,
//   MiniTournamentModal,
//   OpponentModal,
//   RebuyModal,
//   TableSettingsModal,
//   TableStatsModal,
//   ThemeModal,
//   TopupModal,
//   TournamentBreakModal,
//   TournamentRebuyModal,
//   TourneyModal
// } from "../index";

import { ModalAddon } from '../modal-addon/modal-addon'
import { ModalCommon } from '../modal-common/modal-common'
import { ModalMiniTournament } from '../modal-mini-tournament/modal-mini-tournament'
import { ModalOpponent } from '../modal-opponent/modal-opponent'
import { RebuyModal } from '../rebuy-modal/rebuy-modal'
import { TableStatsModal } from '../table-stats-modal/table-stats-modal'
import { ThemeModal } from '../theme-modal/theme-modal'
import { TopupModal } from '../topup-modal/topup-modal'
import { TournamentBreakModal } from '../tournament-break-modal/tournament-break-modal'
import { TournamentRebuyModal } from '../tournament-rebuy-modal/tournament-rebuy-modal'
import { TourneyModal } from '../tourney-modal/tourney-modal'
import { ModalTableSettings } from '../modal-table-settings/modal-table-settings'
import { ModalGameTableStats } from '../modal-game-table-stats/modal-game-table-stats'

interface AllGameModalsProps {
  visible: boolean
  toggleModal: () => void
}

export const AllGameModals: Component<AllGameModalsProps> = observer(
  function AllGameModals({ ...props }) {
    // Pull in one of our MST stores
    // const { someStore, anotherStore } = useStores()
    // OR
    // const rootStore = useStores()

    // Pull in navigation via hook
    // const navigation = useNavigation()
    // All the DOM refs are declared here.
    const [showOpponentPopup, setOpponentPopup] = useState(false);
    const [showSelfPopup, setSelfPopup] = useState(false);
    const [showModalLayer, setModalLayer] = useState(false);
    const [showTopupPopup, setTopupPopup] = useState(false);
    const [showRebuyPopup, setRebuyPopup] = useState(false);
    const [showBreakPopup, setBreakPopup] = useState(false);
    const [showAddonPopup, setAddonPopup] = useState(false);
    const [showBlindPopup, setBlindPopup] = useState(false);
    const [showItmPopup, setItmPopup] = useState(false);
    const [showBountyPopup, setBountyPopup] = useState(false);
    const [showDoubleRebuyPopup, setDoubleRebuyPopup] = useState(false);
    const [showThemePopup, setThemePopup] = useState(false);
    const [showCommonPopup, setCommonPopup] = useState(false);
    const [showMiniLobbyPopup, setMiniLobbyPopup] = useState(false);
    const [showTableSettingsPopup, setTableSettingsPopup] = useState(false);
    const [showGameStats, setGameStats] = useState(false);

    return (
      <View style={styles.table}>
        {
          <View style={{ opacity: showOpponentPopup ? 1 : 0 }}>
            <ModalOpponent
              routeName={"Tournament"}
              keyName={"opponent"}
              visible={showOpponentPopup}
              toggleModal={() => {
                setOpponentPopup(!showOpponentPopup);
              }}
            />
          </View>
        }
        {
          <View style={{ opacity: showSelfPopup ? 1 : 0 }}>
            <ModalOpponent
              routeName={"CashGame"}
              keyName={"self"}
              visible={showSelfPopup}
              toggleModal={() => setSelfPopup(!showSelfPopup)}
            />
          </View>
        }
        {
          <View style={{ opacity: showTopupPopup ? 1 : 0 }}>
            <TopupModal
              visible={showTopupPopup}
              toggleModal={() => setTopupPopup(!showTopupPopup)}
            />
          </View>
        }
        {
          <View style={{ opacity: showRebuyPopup ? 1 : 0 }}>
            <TournamentRebuyModal
              visible={showRebuyPopup}
              toggleModal={() => setRebuyPopup(!showRebuyPopup)}
            />
          </View>
        }
        {
          <View style={{ opacity: showBreakPopup ? 1 : 0 }}>
            <TournamentBreakModal
              addOnBreak={false}
              visible={showBreakPopup}
              toggleModal={() => setBreakPopup(!showBreakPopup)}
            />
          </View>
        }
        {
          <View style={{ opacity: showAddonPopup ? 1 : 0 }}>
            <ModalAddon
              visible={showAddonPopup}
              toggleModal={() => setAddonPopup(!showAddonPopup)}
            />
          </View>
        }
        {
          <View style={{ opacity: showBlindPopup ? 1 : 0 }}>
            <TourneyModal
              titleKey="Blind"
              blindStructure="Money"
              visible={showBlindPopup}
              toggleModal={() => setBlindPopup(!showBlindPopup)}
            />
          </View>
        }
        {
          <View style={{ opacity: showItmPopup ? 1 : 0 }}>
            <TourneyModal
              titleKey="ITM"
              descriptiveText="LessThanEqualThree"
              visible={showItmPopup}
              toggleModal={() => setItmPopup(!showItmPopup)}
            />
          </View>
        }
        {
          <View style={{ opacity: showBountyPopup ? 1 : 0 }}>
            <TourneyModal
              titleKey="ITM"
              tourneyBounty={true}
              visible={showBountyPopup}
              toggleModal={() => setBountyPopup(!showBountyPopup)}
            />
          </View>
        }
        {
          <View style={{ opacity: showDoubleRebuyPopup ? 1 : 0 }}>
            <RebuyModal
              routeKey="Double Re-buy"
              visible={showDoubleRebuyPopup}
              toggleModal={() => setDoubleRebuyPopup(!showDoubleRebuyPopup)}
            />
          </View>
        }
        {
          <View style={{ opacity: showCommonPopup ? 1 : 0 }}>
            <ModalCommon
              visible={showCommonPopup}
              toggleModal={() => setCommonPopup(!showCommonPopup)}
            />
          </View>
        }
        {
          <View style={{ opacity: showThemePopup ? 1 : 0 }}>
            <ThemeModal
              visible={showThemePopup}
              toggleModal={() => setThemePopup(!showThemePopup)}
            />
          </View>
        }
        {
          <View style={{ opacity: showMiniLobbyPopup ? 1 : 0 }}>
            <ModalMiniTournament
              visible={showMiniLobbyPopup}
              toggleModal={() => setMiniLobbyPopup(!showMiniLobbyPopup)}
            />
          </View>
        }
        {
          <View style={{ opacity: showTableSettingsPopup ? 1 : 0 }}>
            <ModalTableSettings
              visible={showTableSettingsPopup}
              toggleModal={() => setTableSettingsPopup(!showTableSettingsPopup)}
            />
          </View>
        }
        {
          <View style={{ opacity: showGameStats ? 1 : 0 }}>
            <ModalGameTableStats
              visible={showGameStats}
              toggleModal={() => setGameStats(!showGameStats)}
            />
          </View>
        }
        {
          <View
            style={styles.MarkupContainer}
          >
            <Text
              style={styles.MarkupButton}
              onPress={() => {
                setModalLayer(false);
                setOpponentPopup(true);
              }}
            >
              Opponent Markup
            </Text>
            <Text
              style={styles.MarkupButton}
              onPress={() => {
                setModalLayer(false);
                setSelfPopup(true);
              }}
            >
              Self Markup
            </Text>
            <Text
              style={styles.MarkupButton}
              onPress={() => {
                setModalLayer(false);
                setTopupPopup(true);
              }}
            >
              Topup Markup
            </Text>
            <Text
              style={styles.MarkupButton}
              onPress={() => {
                setModalLayer(false);
                setRebuyPopup(true);
              }}
            >
              Rebuy Markup
            </Text>
            <Text
              style={styles.MarkupButton}
              onPress={() => {
                setModalLayer(false);
                setBreakPopup(true);
              }}
            >
              Break Markup
            </Text>
            <Text
              style={styles.MarkupButton}
              onPress={() => {
                setModalLayer(false);
                setAddonPopup(true);
              }}
            >
              Addon Markup
            </Text>
            <Text
              style={styles.MarkupButton}
              onPress={() => {
                setModalLayer(false);
                setBlindPopup(true);
              }}
            >
              Blind Markup
            </Text>
            <Text
              style={styles.MarkupButton}
              onPress={() => {
                setModalLayer(false);
                setItmPopup(true);
              }}
            >
              ITM Markup
            </Text>
            <Text
              style={styles.MarkupButton}
              onPress={() => {
                setModalLayer(false);
                setBountyPopup(true);
              }}
            >
              Bounty Markup
            </Text>
            <Text
              ellipsizeMode={"tail"}
              numberOfLines={2}
              style={styles.MarkupButton}
              onPress={() => {
                setModalLayer(false);
                setDoubleRebuyPopup(true);
              }}
            >
              Rebuy/Double Rebuy Markup
            </Text>
            <Text
              style={styles.MarkupButton}
              onPress={() => {
                setModalLayer(false);
                setThemePopup(true);
              }}
            >
              Theme Markup
            </Text>
            <Text
              ellipsizeMode={"tail"}
              numberOfLines={2}
              style={styles.MarkupButton}
              onPress={() => {
                setModalLayer(false);
                setCommonPopup(true);
              }}
            >
              Common Popup Markup
            </Text>
            <Text
              style={styles.MarkupButton}
              onPress={() => {
                setModalLayer(false);
                setMiniLobbyPopup(true);
              }}
            >
              Mini Lobby
            </Text>
            <Text
              style={styles.MarkupButton}
              onPress={() => {
                setModalLayer(false);
                setTableSettingsPopup(true);
              }}
            >
              Table Settings
            </Text>
            <Text
              style={styles.MarkupButton}
              onPress={() => {
                setModalLayer(false);
                setGameStats(true);
              }}
            >
              Game Stats
            </Text>
          </View>
        }
      </View>
    );
  }
);
