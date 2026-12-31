export const SERVICE_PHOTOS: Record<string, string> = {
  'architectural-design': 'hd-160', 'interior-design': 'int-1', 'residential-house-design': 'hd-64',
  '2d-floor-planning': '168', '3d-floor-planning': '3', 'elevation-design': 'hd-150',
  'commercial-design': 'hd-13', 'farmhouse-design': 'hd-82', 'landscape-design': '60',
};
const seq = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => String(a + i));
export const SERVICE_GALLERY: Record<string, string[]> = {
  'architectural-design': seq(86, 94), 'interior-design': seq(1, 9).map((n) => `int-${n}`), 'residential-house-design': seq(62, 67),
  '2d-floor-planning': ['240', '242', '168', '169', '172', '175', '217', '220', '224'], '3d-floor-planning': seq(2, 7),
  'elevation-design': seq(141, 149), 'commercial-design': seq(12, 15), 'farmhouse-design': seq(18, 23), 'landscape-design': ['60'],
};
