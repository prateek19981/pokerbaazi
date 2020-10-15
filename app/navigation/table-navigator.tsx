import React from 'react'
import { Device } from '@utils'
import { useStores } from '@models'

import { PokerDrawer } from '../screens/poker-drawer/poker-drawer'
import { observer } from 'mobx-react-lite'
import { SwipeModal } from '@components'
import { StyleSheet } from 'react-native'
import { colors } from '@theme'

const screenWidth = Device.screenWidth

const styles = StyleSheet.create({
  drawerStyle: {
    flex: 1,
    width: screenWidth * 0.8,
    backgroundColor: colors.transparent,
    alignSelf: 'flex-start'
  }
})

interface TableNavigatorProps {}

export const TableNavigator: React.FunctionComponent<TableNavigatorProps> = observer(props => {
  const store = useStores()

  return (
    <SwipeModal
      isVisible={!!store.PokerModals.showPokerDrawer}
      onBackdropPress={() => store.PokerModals.setShowPokerDrawer(false)}
      onModalHide={() => store.PokerModals.setShowPokerDrawer(false)}
      slideDirection={'left'}
      showHeader={false}
      animationOffset={-200}
      animationDuration={300}
      containerStyle={styles.drawerStyle}
      animatedContainerStyle={styles.drawerStyle}
    >
      <PokerDrawer />
    </SwipeModal>
  )
})
