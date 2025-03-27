import * as React from "react"
import Svg, { SvgProps, Path } from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={32}
    height={31}
    fill="none"
    {...props}
  >
    <Path
      fill="#F15A22"
      fillRule="evenodd"
      d="M2.951 3.834c1.218.722 3.01.999 5.374.857 1.605-.103 3.17-.122 4.517.232L10.497 0S2.919 3.763 2.95 3.834ZM0 7.816l4.427 9.28 7.32-3.268C11.882 7.978 3.898 8.654 0 7.816Z"
      clipRule="evenodd"
    />
    <Path
      fill="#8DC63F"
      fillRule="evenodd"
      d="m5.567 21.94 9.692 8.552 7.861-8.667c-1.372-3.557-3.724-5.413-7.533-4.704l-1.63 3.873c-2.693.348-4.788-.13-6.14-1.599l-2.25 2.546Z"
      clipRule="evenodd"
    />
    <Path
      fill="#00A5E5"
      fillRule="evenodd"
      d="M19.512 1.347 32 6.386l-5.09 12.191c-.522-3.872-2.823-5.754-6.586-5.992.548-.877 1.167-1.63 1.96-2.056l.689-.077-.148-.445a3.787 3.787 0 0 0-1.244-.631c-1.373.019-2.926.683-4.414 1.153l-.445-1.392a1.295 1.295 0 0 1 .032-.966l2.758-6.824Z"
      clipRule="evenodd"
    />
  </Svg>
)
export default SvgComponent
