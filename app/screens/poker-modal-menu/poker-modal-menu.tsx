import React, { useRef } from 'react'
import { InteractionManager, StyleSheet } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { SwipeModal } from '@components'
import { Device } from '@utils'
import { colors } from '@theme'

import { PokerModalMenuComponent } from './poker-modal-menu-component'
import { useNavigation } from '@react-navigation/native'

const screenWidth = Device.screenWidth

const styles = StyleSheet.create({
  PokerMenu: {
    flex: 1,
    width: screenWidth * 0.8,
    backgroundColor: colors.transparent,
    alignSelf: 'flex-start'
  }
})

interface PokerModalMenuProps {}

export const PokerModalMenu: React.FunctionComponent<PokerModalMenuProps> = observer(props => {
  const navigation = useNavigation()
  const store = useStores()

  const onModalHide = async () => {

    const tableToExit = store.PokerTables.activeTable

    // Precalculate nextActiveTable, which is a
    // table that will automatically activate after
    // exiting currently active table.
    const nextActiveTable = store.PokerTables.getNextActiveTable(tableToExit)

    // Navigate!
    nextActiveTable
      ? navigation.navigate(nextActiveTable.id, { disableAnimation: true })
      : navigation.navigate('HomeNavigator', { screen: 'LobbyNavigator' })

    if (tableToExit) {
      await store.PokerTables.exitTable(tableToExit, true)
    }
  }

  return (
    <SwipeModal
      isVisible={store.PokerTables.showPokerMenu.isVisible}
      onBackdropPress={() => store.PokerTables.setShowPokerMenu(false)}
      onModalHide={onModalHide}
      slideDirection={'left'}
      showHeader={false}
      animationOffset={-200}
      animationDuration={300}
      containerStyle={styles.PokerMenu}
      animatedContainerStyle={styles.PokerMenu}
    >
      <PokerModalMenuComponent/>
    </SwipeModal>
  )
})
