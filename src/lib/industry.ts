export function getIndustryNextIndex(current: number, key: string, length: number) {
  if (key === "ArrowRight" || key === "ArrowDown") return (current + 1) % length;
  if (key === "ArrowLeft" || key === "ArrowUp") return (current - 1 + length) % length;
  if (key === "Home") return 0;
  if (key === "End") return length - 1;
  return current;
}

export function shouldAutoCycle(paused: boolean, reducedMotion: boolean) {
  return !paused && !reducedMotion;
}
