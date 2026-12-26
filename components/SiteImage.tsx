import type { CSSProperties, ImgHTMLAttributes } from "react";

type SiteImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & {
  src: string;
  fill?: boolean;
  priority?: boolean;
};

export default function SiteImage({
  fill,
  priority,
  className,
  style,
  alt = "",
  loading,
  ...props
}: SiteImageProps) {
  const fillStyle: CSSProperties | undefined = fill
    ? {
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        ...style,
      }
    : style;

  return (
    <img
      alt={alt}
      className={className}
      loading={priority ? "eager" : loading ?? "lazy"}
      decoding="async"
      style={fillStyle}
      {...props}
    />
  );
}
