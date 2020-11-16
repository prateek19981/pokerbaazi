const WINNING_SHOW_DURATION = 5000
const WINNING_HIDE_DURATION = 50

export const durationBlocks = {
    PlayerBadge: {
        init: 200,
        show: 200,
        hide: 200,
        clean: 150
    },
    PlayerImage: {
        init: 150,
        status: 150,
        clean: 150,
        show: 150,
        hide: 150
    },
    DealCards: {
        open: 150,
        scale: 75,
        highlight: 150,
        remove: 75,
        reset: 75,
        dealing: 75
    },
    Timing: {
        hide: 150
    },
    Dealer: {
        show: 200,
        hide: 200
    },
    OpenCards: {
        highlight: 100,
        start: 0,
        flopPosition: 500,
        flop: 1250,
        turnPosition: 1750,
        turn: 2500,
        riverPosition: 3000,
        river: 3750,
        end: 4250,
        resetStart: 0,
        resetEnd: 500,
    },
    Winner: {
        start: 0,
        show: 250,
        particles: 2000,
        hide: WINNING_SHOW_DURATION - WINNING_HIDE_DURATION,
        end: WINNING_SHOW_DURATION,
    },
    MoveChips: {
        chip: {
            start: 0,
            bet: 150,
            collection: 650,
            win: 1150,
        },
        bump: {
            start: 0,
            bump: 50,
        },
        pots: {
            hidden: 0,
            active: 200,
            bump: 250,
        }
          
    }
}