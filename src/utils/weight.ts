import type { WeightUnit } from "../types/onboarding";

const KG_TO_LBS = 2.20462;

export const WEIGHT_RANGES: Record<WeightUnit, { min: number; max: number }> = {
  kg: { min: 10, max: 200 },
  lbs: { min: 22, max: 485 },
};

function parseWeight(value: string): number | null {
  if (!value) return null;

  const num = Number(value);
  return Number.isNaN(num) ? null : num;
}

export function isValidWeight(value: string, unit: WeightUnit): boolean {
  const num = parseWeight(value);
  if (num === null) return false;

  const { min, max } = WEIGHT_RANGES[unit];
  return num >= min && num <= max;
}

export function hasWeightError(value: string, unit: WeightUnit): boolean {
  if (!value) return false;
  return !isValidWeight(value, unit);
}

export function getWeightRangeText(unit: WeightUnit): string {
  const { min, max } = WEIGHT_RANGES[unit];
  return `Please enter a value between ${min} ${unit} and ${max} ${unit}`;
}

export function convertWeight(
  value: string,
  fromUnit: WeightUnit,
  toUnit: WeightUnit,
): string {
  if (!value || fromUnit === toUnit) return value;

  const num = parseWeight(value);
  if (num === null) return value;

  const converted = toUnit === "kg" ? num / KG_TO_LBS : num * KG_TO_LBS;
  return String(Math.round(converted));
}
