import { useId } from "react";

type Props = {
  className?: string;
  /** Leaves the centre empty so a photo can sit inside the outer frame. */
  frameOnly?: boolean;
};

/** The hexagon symbol from the Dream Trillions logo, redrawn as vector shapes. */
export function BrandMark({ className, frameOnly = false }: Props) {
  const id = useId();
  const outer = `${id}outer`;
  const centre = `${id}centre`;
  const ring = `${id}ring`;
  const dot = `${id}dot`;

  return (
    <svg className={className} viewBox="40 5 984 1262" aria-hidden="true">
      <defs>
        <linearGradient id={outer} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="25" y2="400">
          <stop offset="0" stopColor="#2dcbf8" />
          <stop offset="1" stopColor="#0f1c7d" />
        </linearGradient>
        <linearGradient id={centre} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="700" y2="830">
          <stop offset="0" stopColor="#143890" />
          <stop offset="1" stopColor="#1f7dc1" />
        </linearGradient>
        <linearGradient id={ring} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#17449a" />
          <stop offset="1" stopColor="#2cbef0" />
        </linearGradient>
        <linearGradient id={dot} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#1b5fac" />
          <stop offset="1" stopColor="#112a85" />
        </linearGradient>
      </defs>

      <path
        fill={`url(#${outer})`}
        d={`M499 25V156L151 366V694L${frameOnly ? "198 665V770" : "276 618V728"}L60 845V307Z`}
      />
      <path
        fill={`url(#${outer})`}
        d="M565 25V156L912 366V786L532 1022V1147L1004 845V307Z"
      />
      {!frameOnly && (
        <path
          fill={`url(#${centre})`}
          fillRule="evenodd"
          d="M525 288L781 435V730L525 878L270 730V435ZM525 409L375 496V670L525 757L676 670V496Z"
        />
      )}
      <g transform={frameOnly ? "translate(-10 40)" : undefined}>
        <path
          fill={`url(#${ring})`}
          fillRule="evenodd"
          d="M171 852L279 914V1039L171 1101L63 1039V914ZM171 897L102 937V1016L171 1055L240 1016V937Z"
        />
        <path fill={`url(#${dot})`} d="M413 878L493 924V1016L413 1062L334 1016V924Z" />
        <path fill={`url(#${dot})`} d="M322 1088L379 1121V1186L322 1219L265 1186V1121Z" />
      </g>
    </svg>
  );
}
