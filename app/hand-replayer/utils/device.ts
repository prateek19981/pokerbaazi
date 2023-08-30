import { Dimensions } from 'react-native'

const { height: windowHeight, width: windowWidth } = Dimensions.get('window')

// Keep base table dimension fixed
const MARGIN = 80
const BaseTableWidth = 375
const BaseTableHeight = 553
const BaseTableRatio = BaseTableWidth / BaseTableHeight
const ControlerHeight = 100
const ControlerWidth = 500

const TableContainerHeight = windowHeight - ControlerHeight - MARGIN
const TableContainerWidth = windowWidth

let tableWidth = 0
let tableHeight = 0
let tableScale = 0

function initializeTable() {

  const tableContainerRatio = TableContainerWidth / TableContainerHeight

  if (tableContainerRatio > BaseTableRatio) {
    tableWidth = TableContainerHeight * BaseTableRatio
    tableHeight = TableContainerHeight
  } else {
    tableWidth = TableContainerWidth
    tableHeight = TableContainerWidth / BaseTableRatio
  }
  tableScale = tableHeight / BaseTableHeight
}

let device = null

export const Device = {

  get tableWidth() {
    return tableWidth
  },
  get tableHeight() {
    return tableHeight
  },
  get tableScale() {
    return tableScale
  },
  get controlerHeight() {
    return ControlerHeight * tableScale
  },
  get controlerWidth() {
    return ControlerWidth * tableScale
  },
  get isDebug() {
    return device?.isDebug
  },
  setDevice(d: any) {
    device = d
  }
}

initializeTable()
