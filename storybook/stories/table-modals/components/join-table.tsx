import * as React from 'react'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { useState } from 'react'
import { Story, UseCase } from '../../../views'
import { TableModals } from '../table-modals'
import { View } from 'react-native'
import { Button } from 'react-native-elements'
import { Login } from '../components/login'

export const JoinTable: React.FunctionComponent = observer(() => {
  const store = useStores()

  if (store.isLoggedIn) {
    return (
      <Story>
        <UseCase noPad={true}>
          <TableModals visible={true} toggleModal={() => console.log('click to close')} />
        </UseCase>
      </Story>
    )
  }

  return (
    <Story>
      <UseCase>
        <Login />
      </UseCase>
    </Story>
  )
})
