import React from 'react'
import { TouchableOpacity, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { ScreenHeader } from '@components'
import { colors, Icon } from '@theme'
import { useStores } from '@models'
import { DIALOG_STATE } from '@constants'

import { DrawerHandHistoryTopNavigator } from '../../navigation/drawer-hand-history-navigator'

const ScreenID = 'Drawer.HandHistory'

export interface HandHistoryProps {}

export const DrawerHandHistory: React.FunctionComponent<HandHistoryProps> = observer(() => {
  const rootStore = useStores()
  const { showDialog } = rootStore.GamingHistoryStore

  const openDialog = () => {
    showDialog(ScreenID, DIALOG_STATE.NONE, 'accountApi.gamingHistoryHeader', 'accountApi.gamingHistoryMessage')
  }

  return (
    <View style={{ flex: 1 }}>
      <ScreenHeader
        title={'Hand History'}
        rightComponent={
          <TouchableOpacity onPress={openDialog}>
            <Icon name={'info-icon-big'} color={colors.palette.white} size={18} />
          </TouchableOpacity>
        }
      />
      <DrawerHandHistoryTopNavigator/>
    </View>
  )
})
