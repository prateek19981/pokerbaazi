// New Logic for converting any number to readable format
// This function will do the following:
// 1. The number will be as it is if the number is less than 99.49
// 2. Between 99.50 and 999.49, the number will be rounded off
// 3. Between 999.50 and 99999.49, the number will be appended with K
// 4. Between 99999.50 and 9999999.49, the number will be appended with L
// 5. Above 9999999.50, the number will be appended with Cr

/* For Cashier screen values:
convertNumberToCommasKLC(value,false,true,true);
For all lobby listing values such as buyin and small blind big blind:
convertNumberToCommasKLC(value,true,false,false);
For all table values such as player stack and bets and pot value:
convertNumberToCommasKLC(value,false,false,false);
*/

export function isNumber(n) {
  return /^-?[\d.]+(?:e-?\d+)?$/.test(n)
}

export function addCommasToNumber(n) {
  n = n.toString()
  let lastThree = n.substring(n.length - 3)
  const otherNumbers = n.substring(0, n.length - 3)
  if (otherNumbers !== '') {
    lastThree = ',' + lastThree
  }
  const res = otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + lastThree
  return res
}

export function addKLCToNumber(n) {
  let res = n
  const len = n.toString().length
  if (len === 4 || len === 5) {
    res = Math.round((Math.abs(Number(n)) / 1.0e3) * 100) / 100 + 'K'
  } else if (len === 6 || len === 7) {
    res = Math.round((Math.abs(Number(n)) / 1.0e5) * 100) / 100 + 'L'
  } else {
    res = Math.round((Math.abs(Number(n)) / 1.0e7) * 100) / 100 + 'Cr'
  }
  if (res === '100K') {
    res = '1L'
  } else if (res === '100L') {
    res = '1Cr'
  }
  return res
}

export function convertNumberToCommasKLC(
  numberValue,
  forceKLC = false,
  forceComma = false,
  forceRound = false,
) {
  try {
    if (forceRound) {
      numberValue = Math.floor(numberValue)
    }

    let finalNumberValue = numberValue
    if (isNumber(numberValue)) {
      // Below code rounds of 10.0 to 10
      if (numberValue % 1 === 0) {
        numberValue = Math.round(numberValue)
      }

      // Check what the number is by flooring it
      const roundedNumberValue = Math.floor(numberValue)

      // Find number of digits in number
      const digitCountRoundedNumberValue = roundedNumberValue.toString().length

      if (digitCountRoundedNumberValue <= 2) {
        if (numberValue % 1 === 0) {
          finalNumberValue = numberValue
        } else {
          finalNumberValue = Number(numberValue).toFixed(2)
        }
      } else if (digitCountRoundedNumberValue === 3) {
        finalNumberValue = roundedNumberValue
      } else if (digitCountRoundedNumberValue === 4) {
        if (forceKLC) {
          finalNumberValue = addKLCToNumber(roundedNumberValue)
        } else {
          finalNumberValue = addCommasToNumber(roundedNumberValue)
        }
      } else {
        if (forceComma) {
          finalNumberValue = addCommasToNumber(roundedNumberValue)
        } else {
          finalNumberValue = addKLCToNumber(roundedNumberValue)
        }
      }
    } else {
      // Incorrect Input Given
    }
    return finalNumberValue
  } catch (e) {
    console.log('Exception in converting number to a readable format.', e)
    console.log('Tried Number: ', numberValue)
    return numberValue
  }
}
