import * as React from "react"
import Svg, { SvgProps, Path } from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={12}
    height={12}
    fill="none"
    {...props}
  >
    <Path
      fill="#D53649"
      d="M6 0C2.682 0 0 2.682 0 6s2.682 6 6 6 6-2.682 6-6-2.682-6-6-6Zm3 8.154L8.154 9 6 6.846 3.846 9 3 8.154 5.154 6 3 3.846 3.846 3 6 5.154 8.154 3 9 3.846 6.846 6 9 8.154Z"
    />
  </Svg>
)
export default SvgComponent
