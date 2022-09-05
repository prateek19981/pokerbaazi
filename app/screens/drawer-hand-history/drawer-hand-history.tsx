import React, { useRef } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CustomTouchableOpacity, ScreenHeader } from '@components'
import { colors, Icon } from '@theme'
import { useStores } from '@models'
import { DIALOG_STATE } from '@constants'

import { DrawerHandHistoryTopNavigator } from '../../navigation/drawer-hand-history-navigator'
import { styles } from './drawer-hand-history.style'

export interface HandHistoryProps {}

export const DrawerHandHistory: React.FunctionComponent<HandHistoryProps> = observer(() => {
  const store = useStores()
  const { showDialog } = store.ToasterStore

  const openDialog = useRef(() => {
    showDialog({
      status: DIALOG_STATE.NONE,
      header: 'accountApi.gamingHistoryHeader',
      message: 'accountApi.gamingHistoryMessage'
    })
  }).current

  const RightComponent = useRef(() => (
    <CustomTouchableOpacity onPress={openDialog}>
      <Icon name={'info-icon-big'} color={colors.palette.white} size={18} />
    </CustomTouchableOpacity>
  )).current

  return (
    <View style={styles.Flex}>
      <ScreenHeader title={'Hand History'} rightComponent={<RightComponent/>} />
      <DrawerHandHistoryTopNavigator/>
    </View>
  )
})
