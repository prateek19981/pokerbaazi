export const kycConfig = {
  PAN: {
    orderIndex: 1,
    dependencyDoc: ['ADDRESS']
  },
  ADDRESS: {
    orderIndex: 0,
    dependencyDoc: []
  },
  BANK: {
    orderIndex: 2,
    dependencyDoc: ['PAN', 'ADDRESS']
  }
}
