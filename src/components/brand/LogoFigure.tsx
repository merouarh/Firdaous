/** The logo's pictogram, redrawn as vectors so it can be scaled and recoloured. */
export function LogoFigure({ className, mono = false }: { className?: string; mono?: boolean }) {
  const cyan = mono ? "currentColor" : "var(--brand)";
  const purple = mono ? "currentColor" : "var(--royal)";
  return (
    <svg viewBox="290 178 380 604" aria-hidden className={className}>
      <path fill={cyan} d="M395 185C322 236 292 310 298 388C303 440 362 470 405 518C410 478 446 452 503 424C462 406 428 394 398 362C355 314 355 240 395 185Z" />
      <path fill={cyan} d="M552 508C512 526 480 556 462 596C452 620 456 650 454 680C446 710 441 735 442 758C443 774 455 776 470 776L504 776C490 720 502 680 530 615C548 572 557 545 552 508Z" />
      <path fill={purple} opacity={mono ? 0.75 : 1} d="M568 258C598 300 604 345 570 385C540 420 484 430 440 466C402 498 398 530 410 560C424 600 446 625 454 660C455 625 454 600 475 572C508 530 562 525 604 488C650 448 668 420 662 375C654 320 625 285 568 258Z" />
      <circle fill={cyan} cx="483" cy="351" r="45" />
    </svg>
  );
}
