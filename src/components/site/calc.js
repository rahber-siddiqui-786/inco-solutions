export const RES_TARIFF = 7;
export const COM_TARIFF = 9;
export const UNITS_PER_KW_MONTH = 120;
export const RES_COST_PER_KW = 60000;
export const COM_COST_PER_KW = 45000;
export const TAX_RATE = 0.25;

const roundHalf = (n) => Math.round(n * 2) / 2;

export const residentialSubsidy = (kw) => {
  const central = Math.min(kw, 2) * 30000 + (kw > 2 ? Math.min(kw - 2, 1) * 18000 : 0);
  const state = Math.min(kw, 2) * 15000;
  return Math.min(central, 78000) + Math.min(state, 30000);
};

export const calcResidential = (mode, value) => {
  const v = Number(value) || 0;
  const kw = mode === "bill" ? Math.min(10, Math.max(1, roundHalf(v / RES_TARIFF / UNITS_PER_KW_MONTH))) : Math.min(10, Math.max(1, v));
  const gen = kw * UNITS_PER_KW_MONTH * RES_TARIFF;
  const monthly = mode === "bill" ? Math.min(gen, v) : gen;
  const annual = monthly * 12;
  const cost = kw * RES_COST_PER_KW;
  const benefit = residentialSubsidy(kw);
  const payback = annual > 0 ? (cost - benefit) / annual : 0;
  return { kw, monthly, annual, cost, benefit, payback };
};

export const calcCommercial = (mode, value) => {
  const v = Number(value) || 0;
  const kw = mode === "bill" ? Math.min(500, Math.max(10, Math.round((v * 0.8) / COM_TARIFF / UNITS_PER_KW_MONTH))) : Math.min(500, Math.max(10, v));
  const gen = kw * UNITS_PER_KW_MONTH * COM_TARIFF;
  const monthly = gen;
  const annual = monthly * 12;
  const cost = kw * COM_COST_PER_KW;
  const benefit = cost * 0.4 * TAX_RATE;
  const payback = annual > 0 ? (cost - benefit) / annual : 0;
  return { kw, monthly, annual, cost, benefit, payback };
};
