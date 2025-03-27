import * as React from "react"
import Svg, { SvgProps, Path } from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={24}
    height={24}
    fill="none"
    {...props}
  >
    <Path
      fill="#fff"
      d="M6.628 14.884A6.185 6.185 0 1 0 7.746 7.53h2.545a.882.882 0 1 1 0 1.765H5.878c-.012 0-.023-.007-.035-.007l-.008-.002a.878.878 0 0 1-.84-.874V4a.883.883 0 0 1 1.766 0V6.05a7.928 7.928 0 1 1-1.686 9.672.882.882 0 0 1 1.553-.839Z"
    />
  </Svg>
)
export default SvgComponent
