export type Mobile3dGateInput = {
  webgl: boolean;
  saveData: boolean;
  effectiveType?: string | undefined;
  deviceMemory?: number | undefined;
  hardwareConcurrency?: number;
  reducedMotion: boolean;
};

export function shouldOfferMobile3d({
  webgl,
  saveData,
  effectiveType,
  deviceMemory,
  hardwareConcurrency,
  reducedMotion,
}: Mobile3dGateInput) {
  if (!webgl || saveData || reducedMotion) return false;
  if (effectiveType === "slow-2g" || effectiveType === "2g") return false;
  if (deviceMemory !== undefined && deviceMemory <= 2) return false;
  if (hardwareConcurrency !== undefined && hardwareConcurrency <= 2) return false;
  return true;
}
