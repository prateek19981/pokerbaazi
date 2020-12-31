import React from 'react'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { SwipeModal } from '@components'
import { PokerModalMenuComponent } from './poker-modal-menu-component'
import { useNavigation } from '@react-navigation/native'
import { styles } from './poker-modal-menu.styles'

interface PokerModalMenuProps { }

export const PokerModalMenu: React.FunctionComponent<PokerModalMenuProps> = observer(props => {
  const navigation = useNavigation()
  const store = useStores()

  const onModalHide = async () => {

    const tableToExit = store.PokerTables.openTables.find(table => table.exitInProgress)

    if (tableToExit) {
      // Precalculate nextActiveTable, which is a
      // table that will automatically activate after
      // exiting currently active table.
      const nextActiveTable = store.PokerTables.getNextActiveTable(tableToExit)

      // Navigate!
      if (nextActiveTable) {
        navigation.navigate(nextActiveTable.id, { disableAnimation: true })
      }
      // Remove table from MST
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
      containerStyle={styles.PokerMenuModal}
      animatedContainerStyle={styles.PokerMenuModal}
    >
      <PokerModalMenuComponent/>
    </SwipeModal>
  )
})
