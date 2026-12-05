"use client";

import Image from "next/image";
import { createContext, use, useState, type ReactNode } from "react";

import { cx } from "@/shared/lib/cx";

import { mapName } from "../../model/maps";

import styles from "./MapThumb.module.scss";

const MapImagesContext = createContext<Readonly<Record<string, string>>>({});

// The box of each size in pixels; a fixed box offers only 1x and 2x files
const SIZES = { xs: [32, 20], sm: [44, 28], md: [56, 36] } as const;

// Shares the map pictures of the squad with every MapThumb below it
export const MapImagesProvider = ({
  images,
  children,
}: {
  images: Readonly<Record<string, string>>;
  children: ReactNode;
}) => <MapImagesContext value={images}>{children}</MapImagesContext>;

interface MapThumbProps {
  map: string;
  size?: keyof typeof SIZES;
  className?: string;
}

// A small picture of the map, or its initials when FACEIT has none
const MapThumb = ({ map, size = "sm", className }: MapThumbProps) => {
  const image = use(MapImagesContext)[map];
  const [failed, setFailed] = useState(false);
  return (
    <span aria-hidden="true" className={cx(styles.thumb, styles[size], className)}>
      {image && !failed ? (
        <Image
          src={image}
          alt=""
          width={SIZES[size][0]}
          height={SIZES[size][1]}
          className={styles.image}
          onError={() => setFailed(true)}
        />
      ) : (
        <span className={styles.initials} translate="no">
          {mapName(map).slice(0, 2).toUpperCase()}
        </span>
      )}
    </span>
  );
};

export default MapThumb;
