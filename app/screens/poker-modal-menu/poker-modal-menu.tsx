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
  const closingTable = useRef(false)

  const exitTableHandler = async () => {
    closingTable.current = true
    store.PokerTables.activeTable.setExitInProgress(true)
    store.PokerTables.setShowPokerMenu(false)
  }

  const onModalClosing = async () => {
    // This requestAnimationFrame is required to
    // prevent button from getting stuck.
    store.PokerTables.setShowPokerMenu(false)
    if (closingTable.current) {
      closingTable.current = false
      requestAnimationFrame(() => {
        const activeTable = store.PokerTables.activeTable

        // Precalculate nextActiveTable, which is a
        // table that will automatically activate after
        // exiting currently active table.
        const nextActiveTable = store.PokerTables.getNextActiveTable(activeTable)

        // Navigate!
        nextActiveTable
          ? navigation.navigate(nextActiveTable.id, { disableAnimation: true })
          : navigation.navigate('HomeNavigator', { screen: 'LobbyNavigator' })

        // This requestAnimationFrame is required to
        // let InteractionManager catch up with animations
        // that's just started.
        requestAnimationFrame(() => {
          InteractionManager.runAfterInteractions(async () => {
            await store.PokerTables.exitTable(activeTable, true)
          })
        })
      })
    }
  }

  return (
    <SwipeModal
      isVisible={store.PokerTables.showPokerMenu.isVisible}
      onBackdropPress={() => store.PokerTables.setShowPokerMenu(false)}
      onModalClosing={onModalClosing}
      slideDirection={'left'}
      showHeader={false}
      animationOffset={-200}
      animationDuration={300}
      containerStyle={styles.PokerMenu}
      animatedContainerStyle={styles.PokerMenu}
    >
      <PokerModalMenuComponent exitTableHandler={exitTableHandler}/>
    </SwipeModal>
  )
})
