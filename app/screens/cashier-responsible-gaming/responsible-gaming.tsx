import * as React from 'react'
import { useEffect } from 'react'
import { TouchableOpacity, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { colors, Icon } from '@theme'
import { ScreenHeader, useToaster } from '@components'
import { useStores } from '@models'
import { DialogStateEnum } from '../../models/constants'
import { ResponsibleGamingTopNavigator } from '../../navigation/responsible-gaming-navigator'

const ScreenID = 'ResponsibleGaming'

export interface ResponsibleGamingProps {}

export const ResponsibleGaming: React.FunctionComponent<ResponsibleGamingProps> = observer(props => {
  const rootStore = useStores()
  const { getTableLimitData, showDialog } = rootStore.ResponsibleGamingStore.tableLimitStore
  const { getPokerBreakData } = rootStore.ResponsibleGamingStore.pokerBreakStore
  useToaster(ScreenID, rootStore.ResponsibleGamingStore.tableLimitStore)

  useEffect(() => {
    getTableLimitData(ScreenID)
    getPokerBreakData(ScreenID)
  }, [])

  const openResponsibleGamingModal = () => {
    showDialog(ScreenID, DialogStateEnum.NONE, 'accountApi.responsibleGamingInfoHeader', 'accountApi.responsibleGamingInfoMessage')
  }

  return (
    <View style={{ flex: 1 }}>
      <ScreenHeader
        title={'Responsible Gaming'}
        rightComponent={
          <TouchableOpacity onPress={openResponsibleGamingModal}>
            <Icon name={'info-icon-big'} color={colors.palette.white} size={18} />
          </TouchableOpacity>
        }
      />
      <ResponsibleGamingTopNavigator/>
    </View>
  )
})
