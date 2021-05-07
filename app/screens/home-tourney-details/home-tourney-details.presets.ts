import { colors } from '@theme'

// -1 - None
// 0 - Announced
// 1 - Register
// 2 - UnRegister
// 3 - Join My Table (Registered Tourney)
// 4 - Late Reg (Late Reg Tourney)
// 5 - Observe Table (Started with No Late Reg/Busted/Not Registered)
// 6 - Finished (Completed)
// 7 - Alloting Seat (During Registered and waiting for a seat/table)
// 8 - Seating
// 9 - BuyChips
// 10 - Cancelled
// 11 - Registered
// 12 - Ticket Unavailable

export default {
  0: {
    title: 'Announced',
    backgroundColor: colors.palette.green00,
  },
  1: {
    title: 'Register',
    backgroundColor: colors.palette.blue04,
  },
  2: {
    title: 'Unregister',
    backgroundColor: colors.palette.green0F,
  },
  3: {
    title: 'Join My Table',
    backgroundColor: colors.palette.redC5,
  },
  4: {
    title: 'Late Reg',
    backgroundColor: colors.palette.green0F,
  },
  5: {
    title: 'Observe Table',
    backgroundColor: colors.palette.redC5,
  },
  6: {
    title: 'Finished',
    backgroundColor: colors.palette.redC5,
  },
  7: {
    title: 'Alloting Seat',
    backgroundColor: colors.palette.redC5,
  },
  8: {
    title: 'Seating',
    backgroundColor: colors.palette.redC5,
  },
  9: {
    title: 'Buy Chips',
    backgroundColor: colors.palette.green0F,
  },
  10: {
    title: 'Cancelled',
    backgroundColor: colors.palette.green0F,
  },
  11: {
    title: 'Registered',
    backgroundColor: colors.palette.green0F,
  },
  12: {
    title: 'Ticket unavailable',
    backgroundColor: colors.palette.redC5,
  },

  // 5: {
  //   title: 'Tickets not available',
  //   backgroundColor: colors.palette.redC5,
  // },
}
