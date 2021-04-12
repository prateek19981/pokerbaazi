import { types, flow } from 'mobx-state-tree'

import MyTickets, { StackType } from './ticket-offers/my-tickets'
import PastTickets from './ticket-offers/past-tickets'
import MoreOffers from './ticket-offers/more-offers'
import { Api } from '../../services/account-api/network/api'
import { SnackbarModel, SnackbarStatusEnum } from '../constants'
import { Sentry } from '@services'
export const MyTicketsArrayType = types.array(MyTickets)
export const MyGroupedTicketsArray = types.array(MyTicketsArrayType)
export const PastTicketsArrayType = types.array(PastTickets)
export const MenuOption = types.model('MenuOption', {
  label: types.string,
  value: types.string,
})
export const MyTicketsOptionListArray = types.array(MenuOption)

const TicketOffersStore = types
  .model('TicketOffersStore', {
    pastTickets: PastTicketsArrayType,
    moreOffers: types.array(MoreOffers),
    myTicketOptionSelected: MenuOption,
    groupedMyTickets: MyGroupedTicketsArray,
    myTicketsOptionList: MyTicketsOptionListArray,
    snackbars: types.map(SnackbarModel),
  })
  .volatile(() => ({
    isLoading: false,
  }))
  .actions((self) => {
    // to prepare list of menuItems for search bar on myTickets
    const fetchMenuItems = () => {
      const menuItems = self.groupedMyTickets.map((ticketArray, index) => {
        const obj = {
          label: ticketArray[0].name,
          value: `${index}`,
        }
        return obj
      })
      self.myTicketsOptionList = MyTicketsOptionListArray.create(menuItems)
    }

    const getFormattedStartDate = (dateString) => {
      const dateObj = new Date(dateString)
      const time = dateObj.toLocaleString().split(',')[1]
      const date = dateObj.toDateString().split(' ')
      return `${date[1]} ${date[2]}, ${date[3]} | ${time}`
    }

    const updateMyTickets = (response) => {
      const allTickets = Object.values(response.data.tournaments)
      const groupedTickets = allTickets.map((group: any) => {
        const leftTickets = group.tickets.reduce((acc, cur) => {
          if (cur.used === false) {
            acc++
          }
          return acc
        }, 0)
        const totalTickets = group.tickets.length
        return group.tickets.map((ticket: any) => {
          const startDate = getFormattedStartDate(group.start_date)
          return {
            expiresIn: ticket.expire_on,
            rewards: ticket.reward ? ticket.reward : 'N/A',
            desc: '',
            id: ticket.ticket_id.toString(),
            source: ticket.source,
            name: group.name,
            buyIn: group.buy_in.toString(),
            dateTime: startDate,
            type: group.type,
            used: ticket.used,
            ticketLeft: `${leftTickets} of ${totalTickets} left`,
          }
        })
      })
      self.groupedMyTickets = MyGroupedTicketsArray.create(
        groupedTickets.map((ticketsArray) => {
          return MyTicketsArrayType.create(
            ticketsArray.map((ticket) => {
              return MyTickets.create({ ...ticket })
            }),
          )
        }),
      )
    }

    const updatePastTickets = (res) => {
      const allTickets = Object.values(res.data.tournaments)
      const pastTicketsArray = allTickets.map((group: any) => {
        const ticket = group.tickets[0]
        const startDate = getFormattedStartDate(group.start_date)
        return {
          id: ticket.ticket_id.toString(),
          name: group.name,
          buyIn: group.buy_in.toString(),
          dateTime: startDate,
          used: ticket.used,
        }
      })
      self.pastTickets = PastTicketsArrayType.create(pastTicketsArray)
    }

    const getTicketOffers = flow(function* (screenId: string, filter) {
      try {
        fetchMenuItems()
        self.isLoading = true
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.PENDING, error: '' })
        const result = yield Api.getTicketOffers(filter)
        self.isLoading = false
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.DONE, error: '' })
        const { msg } = result
        const { response } = msg
        const { data } = response
        if (data.type === 'upcoming') {
          updateMyTickets(response)
        } else {
          updatePastTickets(response)
        }
      } catch (error) {
        self.isLoading = false
        Sentry.log(`accountApi.getTicketOffersFailed: ${JSON.stringify({ error })}`)
        self.snackbars.put({ id: screenId, status: SnackbarStatusEnum.ERROR, error: 'accountApi.getTicketOffersFailed' })
        // console.log('account-api-invokes.getTicketOffers.failed')
      }
    })

    /**
     *  To set the selected search option
     */

    const setSelectedOption = (option) => {
      self.myTicketOptionSelected = option
    }

    const clearRequests = () => {
      self.snackbars.clear()
    }

    const removeRequest = (id: string) => {
      self.snackbars.delete(id)
    }

    return { getTicketOffers, setSelectedOption, clearRequests, removeRequest }
  })
  .views((self) => ({
    // To get array of tickets to display
    getTickets() {
      const tickets = self.groupedMyTickets.map((item) => ({
        ...item[0],
        stackType: item.length > 1 ? StackType.MULTIPLE : StackType.SINGLE,
      }))

      // To return a particular ticket when filter is applied
      if (self.myTicketOptionSelected.label) {
        return tickets.filter((item) => item.name === self.myTicketOptionSelected.label)
      }
      return tickets
    },
  }))

export default TicketOffersStore
