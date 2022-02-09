import React from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CustomTouchableOpacity, ScreenHeader } from '@components'
import { colors, Icon } from '@theme'
import { useStores } from '@models'
import { DIALOG_STATE } from '@constants'

import { DrawerHandHistoryTopNavigator } from '../../navigation/drawer-hand-history-navigator'
import { styles } from './drawer-hand-history.style'

const screenId = 'Drawer.HandHistory'

export interface HandHistoryProps {}

export const DrawerHandHistory: React.FunctionComponent<HandHistoryProps> = observer(() => {
  const rootStore = useStores()
  const { showDialog } = rootStore.ToasterStore

  const openDialog = () => {
    showDialog({
      id: screenId,
      status: DIALOG_STATE.NONE,
      header: 'accountApi.gamingHistoryHeader',
      message: 'accountApi.gamingHistoryMessage'
    })
  }

  return (
    <View style={styles.Flex}>
      <ScreenHeader
        title={'Hand History'}
        rightComponent={
          <CustomTouchableOpacity onPress={openDialog}>
            <Icon name={'info-icon-big'} color={colors.palette.white} size={18} />
          </CustomTouchableOpacity>
        }
      />
      <DrawerHandHistoryTopNavigator/>
    </View>
  )
})
