// Optical size (px) every finding icon is scaled to
export const ICON_SIZE = 28;

// Show only the drawn icon (iconBox = x, y, width, height inside the SVG) and
// size it so icons of different shapes look equally large: scale by the
// average of the longest side and the square root of the area.
// iconScale fine-tunes icons whose shape still makes them look too big or small.
// The crop is done with CSS, because small SVGs are inlined as data URLs
// where SVG view fragments don't work.
export function getIconStyles(iconBox, iconScale = 1, svgSize = [56, 48]) {
  if (!iconBox) return {};

  const [x, y, width, height] = iconBox;
  const [svgWidth, svgHeight] = svgSize;
  const opticalSize = (Math.max(width, height) + Math.sqrt(width * height)) / 2;
  const scale = (ICON_SIZE / opticalSize) * iconScale;

  return {
    crop: {
      display: "block",
      overflow: "hidden",
      flex: "none",
      width: `${width * scale}px`,
      height: `${height * scale}px`,
    },
    image: {
      display: "block",
      width: `${svgWidth * scale}px`,
      height: `${svgHeight * scale}px`,
      maxWidth: "none",
      marginLeft: `${-x * scale}px`,
      marginTop: `${-y * scale}px`,
    },
  };
}
