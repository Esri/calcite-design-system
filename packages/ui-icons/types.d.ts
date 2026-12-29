/** A single path in a multipath icon. */
export interface MultiPathEntry {
  /** SVG path commands. */
  d: string;

  /** SVG opacity attribute. Omitted when the path uses full opacity. */
  opacity?: string;
}

/** Path data for an icon at one size. */
export type IconPath = string | MultiPathEntry[];

export type IconSize = 16 | 24 | 32;

/** Search and release information maintained for an icon. */
export interface IconKeywords {
  alias: string[];
  category: string;
  release: string;
  /** Unicode codepoint in the icon font, or null if the icon has no glyph. */
  codepoint?: number | null;
}

/** Catalog entry for an icon variant, with path data keyed by available size. */
export type IconMetadata = IconKeywords &
  Partial<Record<IconSize, IconPath>> & {
    /** Present when at least one size contains multiple paths. */
    multiPath?: true;
  };

/** Version and icon data published in the icon catalog. */
export interface IconCatalog<IconName extends string = string> {
  version: string;
  icons: Record<IconName, IconMetadata>;
}
