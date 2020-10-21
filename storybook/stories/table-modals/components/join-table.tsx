import * as React from 'react'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { Story, UseCase } from '../../../views'
import { TableModals } from '../table-modals'
import { Login } from '../components/login'

export const JoinTable: React.FunctionComponent = observer(() => {
  const store = useStores()
  const authDetails = store.AuthDetails

  if (authDetails.isLoggedIn) {
    return <TableModals visible={true} toggleModal={() => console.log('click to close')} />
  }

  return (
    <Story>
      <UseCase>
        <Login />
      </UseCase>
    </Story>
  )
})
