import React from 'react'
import { StyleSheet } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { SwipeModal } from '@components'
import { Device } from '@utils'
import { colors } from '@theme'

import { PokerModalMenuComponent } from './poker-modal-menu-component'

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
  const store = useStores()
  return (
    <SwipeModal
      isVisible={store.PokerTables.showPokerMenu.isVisible}
      onBackdropPress={() => store.PokerTables.setShowPokerMenu(false)}
      onModalHide={() => store.PokerTables.setShowPokerMenu(false)}
      slideDirection={'left'}
      showHeader={false}
      animationOffset={-200}
      animationDuration={300}
      containerStyle={styles.PokerMenu}
      animatedContainerStyle={styles.PokerMenu}
    >
      <PokerModalMenuComponent />
    </SwipeModal>
  )
})
