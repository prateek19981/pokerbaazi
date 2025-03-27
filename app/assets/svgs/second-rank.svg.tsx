import * as React from "react"
import Svg, {
  SvgProps,
  G,
  Path,
  Mask,
  Defs,
  RadialGradient,
  Stop,
  LinearGradient,
} from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={33}
    height={34}
    fill="none"
    {...props}
  >
    <G>
      <Path fill="#212427" d="M27 5v14.086l-10.204 6.882L6.59 19.086V5H27Z" />
      <Path
        fill="url(#a)"
        stroke="url(#b)"
        strokeWidth={1.045}
        d="m7.999 18.598-.23-.155V6.198h18.054V18.443l-.23.155-8.505 5.738-.292.197-.293-.197L8 18.598Zm8.797 6.74 9.682-6.53V5.523H7.113v13.285l9.683 6.53Z"
      />
      <Mask id="e" fill="#fff">
        <Path d="m9.142 17.781 7.654 5.162 7.654-5.162v-.796l-7.654 5.162-7.654-5.162v.796Z" />
      </Mask>
      <Path
        fill="url(#c)"
        d="m9.142 17.781 7.654 5.162 7.654-5.162v-.796l-7.654 5.162-7.654-5.162v.796Z"
      />
      <Path
        fill="url(#d)"
        d="m9.142 17.781-.584.867-.461-.31v-.557h1.045Zm7.654 5.162.585.866-.585.394-.584-.394.584-.866Zm7.654-5.162h1.045v.556l-.46.31-.585-.866Zm0-.796-.585-.866 1.63-1.1v1.966H24.45Zm-7.654 5.162.585.866-.585.394-.584-.393.584-.867Zm-7.654-5.162H8.097V15.02l1.63 1.099-.585.866Zm.584-.07 7.655 5.161-1.17 1.733-7.653-5.161 1.168-1.733Zm6.486 5.161 7.653-5.161 1.17 1.733-7.654 5.161-1.17-1.733Zm7.192-4.295v-.796h2.09v.796h-2.09Zm1.63.07-7.653 5.162-1.17-1.733 7.654-5.161 1.17 1.733Zm-8.822 5.163-7.654-5.162 1.168-1.733 7.655 5.161-1.17 1.733Zm-6.025-6.029v.796h-2.09v-.796h2.09Z"
        mask="url(#e)"
      />
      <Path
        fill="#fff"
        d="M17.256 8.78c1.668 0 2.628 1.008 2.628 2.268 0 1.368-.78 2.364-3.276 4.74h3.456L19.895 17h-5.027v-1.128c2.76-2.808 3.431-3.564 3.431-4.704 0-.744-.468-1.176-1.163-1.176-.636 0-1.056.264-1.56.852l-.937-.744c.649-.84 1.5-1.32 2.617-1.32Z"
      />
    </G>
    <Defs>
      <RadialGradient
        id="b"
        cx={0}
        cy={0}
        r={1}
        gradientTransform="rotate(50.887 -4.142 21.63) scale(14.7923 61.621)"
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#B6B6B6" />
        <Stop offset={1} stopColor="#666" />
      </RadialGradient>
      <RadialGradient
        id="d"
        cx={0}
        cy={0}
        r={1}
        gradientTransform="rotate(24.982 -34.491 44.672) scale(7.72139 25.1565)"
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#B6B6B6" />
        <Stop offset={1} stopColor="#666" />
      </RadialGradient>
      <LinearGradient
        id="a"
        x1={16.796}
        x2={16.796}
        y1={5}
        y2={25.968}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#28282E" />
        <Stop offset={0.604} stopColor="#1A1A1C" />
        <Stop offset={1} stopColor="#1A1A1C" />
      </LinearGradient>
      <LinearGradient
        id="c"
        x1={16.796}
        x2={16.796}
        y1={16.985}
        y2={22.943}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#28282E" />
        <Stop offset={0.604} stopColor="#1A1A1C" />
        <Stop offset={1} stopColor="#1A1A1C" />
      </LinearGradient>
    </Defs>
  </Svg>
)
export default SvgComponent
