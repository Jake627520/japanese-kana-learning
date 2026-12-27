/**
 * 權威課程單元契約 (Authoritative Unit ID Contract)
 *
 * 定義 u0–u13 總計 14 個學習單元的唯一權威 ID。
 * 獨立於包含龐大教學文本之 unitsData.ts，確保 storage 與 dataPortability 匯入時
 * 不會破壞主應用的 Code Splitting，且可避免循環依賴。
 */

export const VALID_UNIT_IDS = [
  'u0',
  'u1',
  'u2',
  'u3',
  'u4',
  'u5',
  'u6',
  'u7',
  'u8',
  'u9',
  'u10',
  'u11',
  'u12',
  'u13',
] as const;

export type UnitId = typeof VALID_UNIT_IDS[number];

const UNIT_ID_SET = new Set<string>(VALID_UNIT_IDS);

/**
 * 檢查並正規化 Unit ID：
 * - 支援容錯解析（例如歷史測試可能留下之大寫 'U0'–'U13'，自動轉為權威小寫 'u0'–'u13'）
 * - 過濾空白、原型污染鍵、超出範圍之字串或非字串
 * - 若合法則回傳 canonical UnitId，若非法則回傳 null
 */
export function normalizeUnitId(raw: unknown): UnitId | null {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 10) return null;
  if (trimmed === '__proto__' || trimmed === 'constructor' || trimmed === 'prototype') return null;

  const lower = trimmed.toLowerCase();
  if (UNIT_ID_SET.has(lower)) {
    return lower as UnitId;
  }
  return null;
}

export function isValidUnitId(id: string): id is UnitId {
  return UNIT_ID_SET.has(id);
}
