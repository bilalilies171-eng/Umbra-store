export interface MediaConfig {
  logo: string;
  videos: string[];
  audio: string | null;
  productImages: {
    suncreamLight: string;
    hyaluCicaSunSerum: string;
    cleansingOil: string;
    centellaAmpoule: string;
    teaTricaKit: string;
    centellaClassicKit: string;
    poremizingKit: string;
    arenciaVitaminC: string;
    medicubeMudMask: string;
  };
}

const encodeAssetPath = (path: string): string => encodeURI(path);

export const MEDIA: MediaConfig = {
  logo: encodeAssetPath('/images/IMG-20261205-WA0036_5183e021.jpg'),
  videos: [
    encodeAssetPath('/videos/VID-20261206-WA0005_e1aafdaf.mp4'),
    encodeAssetPath('/videos/VID-20261206-WA0008_ede89d30.mp4'),
    encodeAssetPath('/videos/VID-20261206-WA0007_3d4ab627.mp4'),
    encodeAssetPath('/videos/VID-20261206-WA0006_04010cdf.mp4'),
    encodeAssetPath('/videos/VID-20261206-WA0009_bfdcc6df.mp4')
  ],
  audio: encodeAssetPath('/audio/umbra-ambient.mp3'),
  productImages: {
    suncreamLight: encodeAssetPath('/images/e83570d710a94e30bf53f483b62c5070large_57156888.webp'),
    hyaluCicaSunSerum: encodeAssetPath('/images/5069d49666b84d7782832d6c8edad148large_a9a6362e.webp'),
    cleansingOil: encodeAssetPath('/images/bd9e3029b177450c9620f985e55bba39large_16891847.webp'),
    centellaAmpoule: encodeAssetPath('/images/41c6d3c7389544219464e1f59fc1cb86large_f055f95c.webp'),
    teaTricaKit: encodeAssetPath('/images/8ec58fc3930f46f7aabedc031d190d4dlarge_498a860d.webp'),
    centellaClassicKit: encodeAssetPath('/images/6d3dd963e4ac4eddbeb0b07f66d04c64large_c4f2466c.webp'),
    poremizingKit: encodeAssetPath('/images/7bf48570918f4730b6cc394e7a108ec2large_f95f428b.webp'),
    arenciaVitaminC: encodeAssetPath('/images/IMG-20261205-WA0073_da6a73d2.jpg'),
    medicubeMudMask: encodeAssetPath('/images/74T4TP5jd14JyPC343vnIAsePkIj7dxZkklYISg6__1__ee9227d0.webp')
  }
};
