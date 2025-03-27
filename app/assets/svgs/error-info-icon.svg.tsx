import * as React from "react"
import Svg, { SvgProps, Rect, Path } from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={72}
    height={72}
    fill="none"
    {...props}
  >
    <Rect width={72} height={72} fill="#F27618" fillOpacity={0.08} rx={7.2} />
    <Path
      fill="#F27618"
      d="M35.1 14.4c-11.88 0-21.6 9.72-21.6 21.6s9.72 21.6 21.6 21.6S56.7 47.88 56.7 36s-9.72-21.6-21.6-21.6Zm-1.697 9.257h3.394V40.63h-3.394V23.657ZM35.1 49.886c-1.234 0-2.314-1.08-2.314-2.315 0-1.234 1.08-2.314 2.314-2.314s2.314 1.08 2.314 2.315c0 1.234-1.08 2.314-2.314 2.314Z"
    />
  </Svg>
)
export default SvgComponent
