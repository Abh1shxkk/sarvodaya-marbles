/**
 * The Sarvodaya mark: a block of stone with an S cut through it.
 *
 * Redrawn as a vector from the only surviving copies, a 113-pixel JPEG and the
 * old page header (assets-source/logo.jpg, head.jpg). It follows their shapes as
 * closely as those files allow. If the original artwork turns up, replace the
 * paths here and in src/app/icon.svg.
 */
export function LogoMark({
  className = "",
  title,
}: {
  className?: string;
  title?: string;
}) {
  return (
    <svg
      viewBox="20 2 74 92"
      className={className}
      fill="currentColor"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {/* left face of the block, cut by the S */}
      <path d="M26 26 H60 C45 26 31.5 31 33 43 C34.5 55 52 58 54 70 C55 79 48 87 39 91 H26 Z" />
      {/* the S ribbon */}
      <path
        opacity=".72"
        d="M38.5 32 C50 34.5 66 44 69 56 C70.5 64 63 72 56.5 80 C58 75 57.5 71 56.5 68 C53.5 57 37.5 53 36.2 42.5 C35.8 38.5 36.8 35 38.5 32 Z"
      />
      {/* top and bottom faces */}
      <path opacity=".5" d="M26 23.4 L34.5 17.2 L66 16 L72.5 18.8 L64 23.4 Z" />
      <path
        opacity=".5"
        d="M51 84.5 L66.5 78 L73 80.2 L61.5 91 L43.5 91 C47 89.5 49.5 87 51 84.5 Z"
      />
      {/* the ribbon leaving the block */}
      <path
        opacity=".72"
        d="M67 26.5 C75 27.5 86.5 34 88 42.5 C88.4 47 86.6 50.5 84.2 53 C83.4 46 78 38 66 31 Z"
      />
      <path opacity=".5" d="M74 63.5 L88.5 58 L86.5 64.5 L76.5 67.5 Z" />
      <path
        d="M59 6.5 H89 L84.5 11.5"
        fill="none"
        stroke="currentColor"
        strokeOpacity=".5"
        strokeWidth="1.6"
      />
    </svg>
  );
}
