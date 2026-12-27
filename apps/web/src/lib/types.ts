/** Semua nilai uang dalam satuan Rp miliar. */
export type DealId = "cikarang" | "setiabudi" | "sima" | "dago" | "braga" | "bogor";

export type AssetType = "Logistik" | "Hunian" | "Perkantoran" | "Hospitalitas" | "Ritel";

export interface Deal {
  id: DealId;
  name: string;
  city: string;
  type: AssetType;
  /** Modal proyek, termasuk biaya penyiapan aset. */
  capital: number;
  /** Arus kas operasi akhir tahun, skenario dasar. */
  cash: number[];
  /** Hasil penjualan pada akhir periode, skenario dasar. */
  sale: number;
  /**
   * Flag demo dua nilai. Produksi akan memakai status kesiapan dari penelaah
   * (Belum disahkan, Ready to Deal, Conditional, Recovery Required).
   */
  ready: boolean;
  area: string;
  building: string;
  setup: number;
  concept: string;
  risk: string;
  check: string;
  assumption: string;
  operator: string;
  exit: string;
  doc: string;
  source: string;
}

export type ScenarioIndex = 0 | 1 | 2;

export interface Scenario {
  label: string;
  /** Pengali arus kas operasi. */
  op: number;
  /** Pengali hasil penjualan. */
  exit: number;
  note: string;
}

export type ListPage = "peluang" | "tersimpan";
export type PortalPage = ListPage | "bandingkan";
