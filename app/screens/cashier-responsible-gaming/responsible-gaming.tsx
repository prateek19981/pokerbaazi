import React, { useEffect } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CustomTouchableOpacity, ScreenHeader } from '@components'
import { Icon, useTheme } from '@theme'
import { useStores } from '@models'
import { DIALOG_STATE } from '@constants'

import { ResponsibleGamingTopNavigator } from '../../navigation/responsible-gaming-navigator'
import { makeStyles } from './responsible-gaming.styles'

const screenId = 'ResponsibleGaming'

export interface ResponsibleGamingProps {}

export const ResponsibleGaming: React.FunctionComponent<ResponsibleGamingProps> = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const rootStore = useStores()
  const { getTableLimitData } = rootStore.ResponsibleGamingStore.TableLimitStore
  const { getPokerBreakData } = rootStore.ResponsibleGamingStore.PokerBreakStore
  const { showDialog } = rootStore.ToasterStore

  useEffect(() => {
    getTableLimitData(screenId)
    getPokerBreakData(screenId)
  }, [])

  const openResponsibleGamingModal = () => {
    showDialog({
      id: screenId,
      status: DIALOG_STATE.FAILURE,
      header: 'accountApi.responsibleGamingInfoHeader',
      message: 'accountApi.responsibleGamingInfoMessage',
    })
  }

  return (
    <View style={styles.Flex}>
      <ScreenHeader
        title={'Responsible Gaming'}
        rightComponent={
          <CustomTouchableOpacity onPress={openResponsibleGamingModal}>
            <Icon name={'info-icon-big'} color={colors.palette.white} size={18} />
          </CustomTouchableOpacity>
        }
      />
      <ResponsibleGamingTopNavigator/>
    </View>
  )
})
