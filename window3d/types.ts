import * as THREE from 'three';

export type ProfileColor = 'silver' | 'white' | 'anthracite' | 'wood';
export type Language = 'uz' | 'ru' | 'en';

export interface PartInfo {
  id: string;
  nameUz: string;
  nameRu: string;
  nameEn: string;
  descUz: string;
  descRu: string;
  descEn: string;
  /** explode offset along Z (mm units) */
  explodeOffset: number;
  /** hotspot position in 2D section space [v, u] */
  hotspotPos: [number, number];
}

export interface SceneAPI {
  mount(container: HTMLElement): void;
  unmount(): void;
  setCutProgress(v: number): void;    // 0–1 (1 = fully open cut)
  setExplode(v: number): void;        // 0–1
  setXRay(on: boolean): void;
  setAutoRotate(on: boolean): void;
  setProfileColor(c: ProfileColor): void;
  setCamera(preset: CameraPreset): void;
  highlightPart(id: string | null): void;
  onResize(): void;
}

export type CameraPreset = 'front' | 'back' | 'top' | 'bottom' | 'side' | 'cut';

export const PARTS: PartInfo[] = [
  {
    id: 'frame_alu',
    nameUz: 'Rama profili', nameRu: 'Профиль рамы', nameEn: 'Frame profile',
    descUz: 'Devorga mahkamlanadigan asosiy qism, koʻp kamerali alyuminiy',
    descRu: 'Основная часть, крепящаяся к стене, многокамерный алюминий',
    descEn: 'Main part fixed to the wall, multi-chamber aluminium',
    explodeOffset: -70, hotspotPos: [25, 10],
  },
  {
    id: 'sash_alu',
    nameUz: 'Tabaqa', nameRu: 'Створка', nameEn: 'Sash',
    descUz: 'Ochiladigan qism, u ham termokoʻprikli',
    descRu: 'Открывающаяся часть, также с термомостом',
    descEn: 'Opening part, also with thermal break',
    explodeOffset: -70, hotspotPos: [25, 65],
  },
  {
    id: 'thermal',
    nameUz: 'Termokoʻprik (poliamid)', nameRu: 'Термомост (полиамид)', nameEn: 'Thermal break (polyamide)',
    descUz: 'Tashqi va ichki alyuminiyni ajratadi, sovuq ichkariga oʻtmaydi',
    descRu: 'Разделяет наружный и внутренний алюминий, холод не проходит',
    descEn: 'Separates outer and inner aluminium, blocks cold transfer',
    explodeOffset: 0, hotspotPos: [32, 25],
  },
  {
    id: 'foam',
    nameUz: 'Izolyatsion koʻpik', nameRu: 'Изоляционная пена', nameEn: 'Insulation foam',
    descUz: 'Issiqlik yoʻqotilishini yanada kamaytiradi',
    descRu: 'Дополнительно снижает теплопотери',
    descEn: 'Further reduces heat loss',
    explodeOffset: 0, hotspotPos: [32, 25],
  },
  {
    id: 'seal',
    nameUz: 'EPDM zichlagichlar', nameRu: 'EPDM уплотнители', nameEn: 'EPDM seals',
    descUz: 'Shamol, chang va shovqinni oʻtkazmaydi',
    descRu: 'Не пропускают ветер, пыль и шум',
    descEn: 'Block wind, dust and noise',
    explodeOffset: -47, hotspotPos: [32, 52],
  },
  {
    id: 'bead',
    nameUz: 'Shtapik', nameRu: 'Штапик', nameEn: 'Glazing bead',
    descUz: 'Shisha paketni ichkaridan qisib turadi',
    descRu: 'Прижимает стеклопакет изнутри',
    descEn: 'Clamps the glass unit from inside',
    explodeOffset: 90, hotspotPos: [58, 88],
  },
  {
    id: 'glass',
    nameUz: 'Uch qavatli shisha paket', nameRu: 'Трёхкамерный стеклопакет', nameEn: 'Triple glazing unit',
    descUz: 'Issiqlik va shovqindan himoya',
    descRu: 'Защита от тепла и шума',
    descEn: 'Protection from heat and noise',
    explodeOffset: 0, hotspotPos: [31, 90],
  },
  {
    id: 'argon',
    nameUz: 'Argon', nameRu: 'Аргон', nameEn: 'Argon',
    descUz: 'Shishalar orasidagi gaz, havodan yomonroq issiqlik oʻtkazadi',
    descRu: 'Газ между стёклами, хуже проводит тепло, чем воздух',
    descEn: 'Gas between panes, conducts heat worse than air',
    explodeOffset: 0, hotspotPos: [31, 90],
  },
  {
    id: 'spacer',
    nameUz: 'Distansion ramka + silikagel', nameRu: 'Дистанционная рамка + силикагель', nameEn: 'Spacer + silica gel',
    descUz: 'Shishalar orasidagi masofani ushlaydi, namlikni yutadi',
    descRu: 'Держит расстояние между стёклами, поглощает влагу',
    descEn: 'Maintains spacing, absorbs moisture',
    explodeOffset: -12, hotspotPos: [23, 89],
  },
  {
    id: 'sealant',
    nameUz: 'Germetik', nameRu: 'Герметик', nameEn: 'Sealant',
    descUz: 'Paketni zich yopib turadi',
    descRu: 'Герметично закрывает пакет',
    descEn: 'Seals the glass unit airtight',
    explodeOffset: -12, hotspotPos: [23, 83],
  },
];
