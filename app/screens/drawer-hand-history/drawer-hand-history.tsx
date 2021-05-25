import * as React from 'react'
import { TouchableOpacity, View } from 'react-native'
import { ScreenHeader, useToaster } from '@components'
import { colors, Icon } from '@theme'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { DialogStateEnum } from '../../models/constants'
import { DrawerHandHistoryTopNavigator } from '../../navigation/drawer-hand-history-navigator'

const ScreenID = 'Drawrer.HandHistory'

export interface HandHistoryProps {}

export const DrawerHandHistory: React.FunctionComponent<HandHistoryProps> = observer((props) => {
  const rootStore = useStores()
  const { showDialog } = rootStore.GamingHistoryStore
  useToaster(ScreenID, rootStore.GamingHistoryStore)

  const openDialog = () => {
    showDialog(ScreenID, DialogStateEnum.NONE, 'accountApi.gamingHistoryHeader', 'accountApi.gamingHistoryMessage')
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
