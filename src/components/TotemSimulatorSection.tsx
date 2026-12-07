import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Camera,
  Download,
  Image as ImageIcon,
  Printer,
  RotateCcw,
  Sparkles,
  Video,
} from 'lucide-react';
import {
  DEMO_CAPTURE_IMAGES,
  SIMULATOR_WHATSAPP_URL,
  STRIP_FOOTER_SIGNATURE,
} from '../data/goclickData';
import { BrandLogo, ShutterApertureMark } from './BrandLogo';
import { WhatsAppIcon } from './WhatsAppIcon';

type SimulatorStage = 'idle' | 'ready' | 'counting' | 'printing' | 'done';
type SimulatorLayout = 'tirinha' | 'polaroid' | 'foto-unica';

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    if (!src.startsWith('data:') && !src.startsWith('blob:')) {
      img.crossOrigin = 'anonymous';
    }
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  dx: number,
  dy: number,
  dw: number,
  dh: number
) {
  const imgRatio = img.width / img.height;
  const targetRatio = dw / dh;
  let sx = 0;
  let sy = 0;
  let sw = img.width;
  let sh = img.height;

  if (imgRatio > targetRatio) {
    sw = img.height * targetRatio;
    sx = (img.width - sw) / 2;
  } else {
    sh = img.width / targetRatio;
    sy = (img.height - sh) / 2;
  }

  ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
}

async function generatePrintDataUrl(
  photos: string[],
  layout: SimulatorLayout
): Promise<string> {
  if (layout === 'foto-unica') {
    const width = 900;
    const height = 1350; // 10x15 cm vertical proportion
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return '';

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = '#E5E7EB';
    ctx.lineWidth = 6;
    ctx.strokeRect(14, 14, width - 28, height - 28);

    // Top Header
    const centerX = width / 2;
    ctx.strokeStyle = '#0F0F0F';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(centerX - 78, 76, 18, 0, Math.PI * 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(centerX - 78, 76, 6, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#0F0F0F';
    ctx.font = '700 40px Outfit, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('GoClick', centerX - 46, 78);

    ctx.fillStyle = '#6B7280';
    ctx.font = '500 18px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('FOTO TRADICIONAL 10×15 CM', centerX, 126);

    // Single full-frame photo slot
    const padX = 52;
    const photoY = 160;
    const photoW = width - padX * 2;
    const photoH = 1020;

    ctx.fillStyle = '#F7F8FA';
    ctx.fillRect(padX, photoY, photoW, photoH);

    if (photos[0]) {
      try {
        const loaded = await loadImage(photos[0]);
        drawCoverImage(ctx, loaded, padX, photoY, photoW, photoH);
      } catch {
        ctx.fillStyle = '#E5E7EB';
        ctx.fillRect(padX, photoY, photoW, photoH);
      }
    }

    ctx.strokeStyle = '#E5E7EB';
    ctx.lineWidth = 3;
    ctx.strokeRect(padX, photoY, photoW, photoH);

    // Footer Signature
    ctx.fillStyle = '#0F0F0F';
    ctx.font = '600 22px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(STRIP_FOOTER_SIGNATURE, centerX, height - 92);

    ctx.fillStyle = '#9E9E9E';
    ctx.font = '500 16px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Lembrança instantânea 10×15 cm · Teixeira de Freitas - BA', centerX, height - 52);

    return canvas.toDataURL('image/png');
  }

  if (layout === 'polaroid') {
    const width = 900;
    const height = 1140;
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return '';

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = '#E5E7EB';
    ctx.lineWidth = 6;
    ctx.strokeRect(14, 14, width - 28, height - 28);

    const pad = 64;
    const photoSize = width - pad * 2;
    const photoY = 64;

    ctx.fillStyle = '#F7F8FA';
    ctx.fillRect(pad, photoY, photoSize, photoSize);

    if (photos[0]) {
      try {
        const loaded = await loadImage(photos[0]);
        drawCoverImage(ctx, loaded, pad, photoY, photoSize, photoSize);
      } catch {
        ctx.fillStyle = '#E5E7EB';
        ctx.fillRect(pad, photoY, photoSize, photoSize);
      }
    }

    ctx.strokeStyle = '#E5E7EB';
    ctx.lineWidth = 3;
    ctx.strokeRect(pad, photoY, photoSize, photoSize);

    // Classic Polaroid bottom chin
    const centerX = width / 2;
    const brandY = photoY + photoSize + 76;

    ctx.strokeStyle = '#0F0F0F';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(centerX - 78, brandY, 18, 0, Math.PI * 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(centerX - 78, brandY, 6, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#0F0F0F';
    ctx.font = '700 40px Outfit, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('GoClick', centerX - 46, brandY + 2);

    ctx.fillStyle = '#6B7280';
    ctx.font = '500 18px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('MOLDURA POLAROID · 10×15 CM', centerX, brandY + 52);

    ctx.fillStyle = '#0F0F0F';
    ctx.font = '600 20px "JetBrains Mono", monospace';
    ctx.fillText(STRIP_FOOTER_SIGNATURE, centerX, height - 74);

    ctx.fillStyle = '#9E9E9E';
    ctx.font = '500 15px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Lembrança instantânea · Teixeira de Freitas - BA', centerX, height - 38);

    return canvas.toDataURL('image/png');
  }

  // Tirinha (3 Poses)
  const width = 560;
  const height = 1480;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = '#E5E7EB';
  ctx.lineWidth = 4;
  ctx.strokeRect(10, 10, width - 20, height - 20);

  const centerX = width / 2;
  ctx.strokeStyle = '#0F0F0F';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(centerX - 66, 62, 16, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(centerX - 66, 62, 5.5, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#0F0F0F';
  ctx.font = '700 34px Outfit, sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('GoClick', centerX - 38, 63);

  ctx.fillStyle = '#6B7280';
  ctx.font = '500 16px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('TOTENS & EXPERIÊNCIAS EM EVENTOS', centerX, 106);

  ctx.strokeStyle = '#E5E7EB';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(40, 128);
  ctx.lineTo(width - 40, 128);
  ctx.stroke();

  const slotX = 40;
  const slotW = width - 80;
  const slotH = 365;
  const startY = 152;
  const gapY = 26;

  for (let i = 0; i < 3; i++) {
    const y = startY + i * (slotH + gapY);
    const src = photos[i];

    ctx.fillStyle = '#F7F8FA';
    ctx.fillRect(slotX, y, slotW, slotH);

    if (src) {
      try {
        const loaded = await loadImage(src);
        drawCoverImage(ctx, loaded, slotX, y, slotW, slotH);
      } catch {
        ctx.fillStyle = '#E5E7EB';
        ctx.fillRect(slotX, y, slotW, slotH);
      }
    }

    ctx.strokeStyle = '#E5E7EB';
    ctx.lineWidth = 2;
    ctx.strokeRect(slotX, y, slotW, slotH);
  }

  ctx.fillStyle = '#0F0F0F';
  ctx.font = '600 18px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText(STRIP_FOOTER_SIGNATURE, centerX, height - 74);

  ctx.fillStyle = '#9E9E9E';
  ctx.font = '500 13px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Lembrança instantânea 10×15 cm · Teixeira de Freitas - BA', centerX, height - 42);

  return canvas.toDataURL('image/png');
}

export const TotemSimulatorSection: React.FC = () => {
  const [stage, setStage] = useState<SimulatorStage>('idle');
  const [selectedLayout, setSelectedLayout] = useState<SimulatorLayout>('tirinha');
  const [mode, setMode] = useState<'camera' | 'demo'>('camera');
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [currentPose, setCurrentPose] = useState<number>(1);
  const [countdown, setCountdown] = useState<number>(3);
  const [flashActive, setFlashActive] = useState<boolean>(false);
  const [capturedPhotos, setCapturedPhotos] = useState<string[]>([]);
  const [stripDataUrl, setStripDataUrl] = useState<string>('');
  const [stripEjected, setStripEjected] = useState<boolean>(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const timersRef = useRef<number[]>([]);

  const totalPoses = selectedLayout === 'tirinha' ? 3 : 1;

  const clearAllTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearAllTimers();
      stopCamera();
    };
  }, [clearAllTimers, stopCamera]);

  useEffect(() => {
    if ((stage === 'ready' || stage === 'counting') && mode === 'camera' && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
      videoRef.current.play().catch(() => {});
    }
  }, [stage, mode]);

  const captureSingleFrame = useCallback(
    (poseIndex: number): string => {
      if (mode === 'camera' && videoRef.current && videoRef.current.videoWidth > 0) {
        const video = videoRef.current;
        const captureCanvas = document.createElement('canvas');
        captureCanvas.width =
          selectedLayout === 'foto-unica' ? 840 : selectedLayout === 'polaroid' ? 800 : 720;
        captureCanvas.height =
          selectedLayout === 'foto-unica' ? 1050 : selectedLayout === 'polaroid' ? 800 : 540;
        const ctx = captureCanvas.getContext('2d');
        if (ctx) {
          ctx.translate(captureCanvas.width, 0);
          ctx.scale(-1, 1);

          const vRatio = video.videoWidth / video.videoHeight;
          const tRatio = captureCanvas.width / captureCanvas.height;
          let sx = 0;
          let sy = 0;
          let sw = video.videoWidth;
          let sh = video.videoHeight;
          if (vRatio > tRatio) {
            sw = video.videoHeight * tRatio;
            sx = (video.videoWidth - sw) / 2;
          } else {
            sh = video.videoWidth / tRatio;
            sy = (video.videoHeight - sh) / 2;
          }
          ctx.drawImage(video, sx, sy, sw, sh, 0, 0, captureCanvas.width, captureCanvas.height);
          return captureCanvas.toDataURL('image/jpeg', 0.92);
        }
      }
      return DEMO_CAPTURE_IMAGES[poseIndex % DEMO_CAPTURE_IMAGES.length];
    },
    [mode, selectedLayout]
  );

  const finishSession = useCallback(
    async (photos: string[], layout: SimulatorLayout) => {
      setStage('printing');
      setStripEjected(false);
      stopCamera();

      const dataUrl = await generatePrintDataUrl(photos, layout);
      setStripDataUrl(dataUrl);

      const t1 = window.setTimeout(() => {
        setStripEjected(true);
      }, 160);

      const t2 = window.setTimeout(() => {
        setStage('done');
      }, 1350);

      timersRef.current.push(t1, t2);
    },
    [stopCamera]
  );

  const runPoseSequence = useCallback(() => {
    clearAllTimers();
    setCapturedPhotos([]);
    setStripDataUrl('');
    setStripEjected(false);
    setStage('counting');

    const collected: string[] = [];
    const layoutSnapshot = selectedLayout;
    const poseCount = layoutSnapshot === 'tirinha' ? 3 : 1;

    const runPose = (poseNum: number) => {
      setCurrentPose(poseNum);
      setCountdown(3);

      const t2 = window.setTimeout(() => setCountdown(2), 750);
      const t1 = window.setTimeout(() => setCountdown(1), 1500);
      const tSnap = window.setTimeout(() => {
        setFlashActive(true);
        const snap = captureSingleFrame(poseNum - 1);
        collected.push(snap);
        setCapturedPhotos([...collected]);

        const tFlashOff = window.setTimeout(() => setFlashActive(false), 260);
        timersRef.current.push(tFlashOff);

        if (poseNum < poseCount) {
          const tNext = window.setTimeout(() => runPose(poseNum + 1), 650);
          timersRef.current.push(tNext);
        } else {
          const tDone = window.setTimeout(() => {
            finishSession(collected, layoutSnapshot);
          }, 700);
          timersRef.current.push(tDone);
        }
      }, 2250);

      timersRef.current.push(t2, t1, tSnap);
    };

    runPose(1);
  }, [captureSingleFrame, clearAllTimers, finishSession, selectedLayout]);

  const startCameraMode = async () => {
    setCameraError(null);
    setMode('camera');

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setCameraError('Seu navegador não disponibilizou a câmera. Ativamos o modo demonstração para você testar.');
      setMode('demo');
      setStage('ready');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 960 } },
        audio: false,
      });
      streamRef.current = stream;
      setStage('ready');
    } catch {
      setCameraError(
        'Acesso à câmera não autorizado. Sem problemas: você pode testar agora mesmo no modo demonstração.'
      );
      setMode('demo');
      setStage('ready');
    }
  };

  const startDemoMode = () => {
    stopCamera();
    setCameraError(null);
    setMode('demo');
    setStage('ready');
  };

  const handleReset = () => {
    clearAllTimers();
    stopCamera();
    setCapturedPhotos([]);
    setStripDataUrl('');
    setStripEjected(false);
    setFlashActive(false);
    setCameraError(null);
    setStage('idle');
  };

  const handleDownloadStrip = () => {
    if (!stripDataUrl) return;
    const link = document.createElement('a');
    link.href = stripDataUrl;
    link.download =
      selectedLayout === 'foto-unica'
        ? 'foto-10x15-goclick.png'
        : selectedLayout === 'polaroid'
        ? 'polaroid-goclick.png'
        : 'tirinha-goclick.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section
      id="simulador"
      aria-labelledby="simulador-titulo"
      className="bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium tracking-wide text-[#C89D6C]">
            Simulador Interativo do Totem Online
          </p>
          <h2
            id="simulador-titulo"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F0F0F] sm:text-4xl text-balance"
          >
            Teste o Totem GoClick agora mesmo!
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4B5563] sm:text-base">
            Escolha entre Tirinhas (3 poses), Polaroid ou Foto Única 10×15 cm, faça os cliques e simule a impressão na nossa estação de madeira.
          </p>
        </div>

        {/* Totem Hardware + Wooden Printer Station Layout */}
        <div className="mt-12 grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left / Center: Natural Wood Retro Totem Frame */}
          <div className="lg:col-span-7 flex flex-col items-center">
            {/* Top Metallic Round Flash Reflector + Lateral Studio LED */}
            <div className="relative flex items-end justify-center gap-3">
              <div
                aria-hidden="true"
                className={`mb-2 flex h-14 w-20 flex-col items-center justify-center rounded-lg border-2 border-[#0F0F0F] transition-all duration-300 ${
                  stage === 'ready' || stage === 'counting'
                    ? 'bg-white shadow-[0_0_24px_rgba(255,255,255,0.95)]'
                    : 'bg-[#F7F8FA]'
                }`}
              >
                <div className="grid grid-cols-4 gap-1 opacity-40">
                  {Array.from({ length: 8 }).map((_, idx) => (
                    <span key={idx} className="h-1.5 w-1.5 rounded-full bg-[#9E9E9E]" />
                  ))}
                </div>
              </div>

              <div className="flex flex-col items-center" aria-hidden="true">
                <div
                  className={`flex h-20 w-20 items-center justify-center rounded-full border-4 border-[#9E9E9E] bg-gradient-to-br from-[#E5E7EB] via-white to-[#9E9E9E] shadow-sm transition-transform duration-150 ${
                    flashActive ? 'scale-105 brightness-125' : ''
                  }`}
                >
                  <div className="h-7 w-7 rounded-full border border-[#9E9E9E] bg-white/90 shadow-inner" />
                </div>
                <div className="h-3 w-3 bg-[#0F0F0F]" />
              </div>
            </div>

            {/* Freijó Natural Wood Cabinet */}
            <div className="relative w-full max-w-[390px] rounded-2xl border-2 border-[#A67C4E] bg-[#C89D6C] p-4 sm:p-5 shadow-md">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-8 left-1.5 flex w-1 flex-col justify-between opacity-35"
              >
                {Array.from({ length: 12 }).map((_, idx) => (
                  <span key={idx} className="h-0.5 w-full bg-[#5C3D1E]" />
                ))}
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-8 right-1.5 flex w-1 flex-col justify-between opacity-35"
              >
                {Array.from({ length: 12 }).map((_, idx) => (
                  <span key={idx} className="h-0.5 w-full bg-[#5C3D1E]" />
                ))}
              </div>

              {/* Prominent Circular Black DSLR Lens */}
              <div className="mb-4 flex justify-center">
                <div className="relative flex h-16 w-16 items-center justify-center rounded-full border-4 border-[#1F1F1F] bg-[#0F0F0F] shadow-inner">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#404040] bg-[#171717]">
                    <div className="h-4 w-4 rounded-full bg-gradient-to-tr from-[#0F0F0F] via-[#374151] to-white/60" />
                  </div>
                </div>
              </div>

              {/* Central Vertical Interactive Touchscreen */}
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl border-4 border-[#0F0F0F] bg-[#0F0F0F] text-white">
                {/* White Shutter Flash Overlay */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 z-30 bg-white transition-opacity duration-200 ${
                    flashActive ? 'opacity-95' : 'opacity-0'
                  }`}
                />

                {/* Stage 1: Initial Screen with Format Selector */}
                {stage === 'idle' && (
                  <div className="flex h-full flex-col items-center justify-between bg-white p-5 text-center text-[#0F0F0F]">
                    <div className="pt-1">
                      <BrandLogo variant="header" />
                    </div>

                    <div className="my-auto flex w-full flex-col items-center">
                      <h3 className="font-display text-lg font-bold tracking-tight text-[#0F0F0F]">
                        Como você quer testar?
                      </h3>

                      {/* Pre-camera Layout Selector (Tirinhas 3 Poses / Polaroid / 10x15 Foto Única) */}
                      <div
                        role="group"
                        aria-label="Escolher formato de teste do totem"
                        className="mt-3 grid w-full grid-cols-3 gap-1 rounded-xl border border-[#E5E7EB] bg-[#F7F8FA] p-1"
                      >
                        <button
                          type="button"
                          aria-pressed={selectedLayout === 'tirinha'}
                          onClick={() => setSelectedLayout('tirinha')}
                          className={`min-h-[40px] rounded-lg px-1.5 py-1.5 text-[11px] font-semibold leading-tight transition-colors ${
                            selectedLayout === 'tirinha'
                              ? 'bg-[#0F0F0F] text-white'
                              : 'text-[#4B5563] hover:text-[#0F0F0F]'
                          }`}
                        >
                          Tirinhas (3 Poses)
                        </button>
                        <button
                          type="button"
                          aria-pressed={selectedLayout === 'polaroid'}
                          onClick={() => setSelectedLayout('polaroid')}
                          className={`min-h-[40px] rounded-lg px-1.5 py-1.5 text-[11px] font-semibold leading-tight transition-colors ${
                            selectedLayout === 'polaroid'
                              ? 'bg-[#0F0F0F] text-white'
                              : 'text-[#4B5563] hover:text-[#0F0F0F]'
                          }`}
                        >
                          Polaroid
                        </button>
                        <button
                          type="button"
                          aria-pressed={selectedLayout === 'foto-unica'}
                          onClick={() => setSelectedLayout('foto-unica')}
                          className={`min-h-[40px] rounded-lg px-1.5 py-1.5 text-[11px] font-semibold leading-tight transition-colors ${
                            selectedLayout === 'foto-unica'
                              ? 'bg-[#0F0F0F] text-white'
                              : 'text-[#4B5563] hover:text-[#0F0F0F]'
                          }`}
                        >
                          10×15 Única
                        </button>
                      </div>

                      <p className="mt-3 max-w-[250px] text-xs leading-relaxed text-[#4B5563]">
                        {selectedLayout === 'tirinha'
                          ? '3 cliques rápidos em sequência para montar sua tirinha clássica GoClick.'
                          : selectedLayout === 'polaroid'
                          ? '1 clique quadrado com moldura branca clássica estilo Polaroid personalizada.'
                          : '1 clique amplo em alta definição ocupando toda a folha 10×15 cm.'}
                      </p>

                      <button
                        type="button"
                        onClick={startCameraMode}
                        className="mt-4 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#0F0F0F] px-4 py-3 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#262626] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F0F0F]"
                      >
                        <Camera className="h-4 w-4 text-[#C89D6C]" />
                        <span>Toque na Tela para Testar</span>
                      </button>

                      <button
                        type="button"
                        onClick={startDemoMode}
                        className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#6B7280] underline decoration-[#D1D5DB] underline-offset-4 hover:text-[#0F0F0F]"
                      >
                        <ImageIcon className="h-3.5 w-3.5" />
                        <span>Testar sem ligar a câmera (modo demo)</span>
                      </button>
                    </div>

                    <p className="font-mono text-[10px] text-[#9E9E9E]">
                      {selectedLayout === 'tirinha'
                        ? '10×15 cm · Tirinhas de 3 poses'
                        : selectedLayout === 'polaroid'
                        ? '10×15 cm · Moldura estilo Polaroid'
                        : '10×15 cm · Foto única tradicional'}
                    </p>
                  </div>
                )}

                {/* Stage 2 & 3: Camera Live Preview / Demo Feed + Countdown */}
                {(stage === 'ready' || stage === 'counting') && (
                  <div className="relative flex h-full flex-col justify-between bg-[#0F0F0F]">
                    <div className="relative flex-1 overflow-hidden">
                      {mode === 'camera' ? (
                        <video
                          ref={videoRef}
                          autoPlay
                          playsInline
                          muted
                          className="h-full w-full -scale-x-100 object-cover"
                        />
                      ) : (
                        <img
                          src={
                            DEMO_CAPTURE_IMAGES[
                              (stage === 'counting' ? currentPose - 1 : 0) %
                                DEMO_CAPTURE_IMAGES.length
                            ]
                          }
                          alt="Prévia em modo demonstração do totem"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                      )}

                      <div className="absolute inset-x-3 top-3 flex items-center justify-between">
                        <span className="rounded-lg bg-black/65 px-2.5 py-1 font-mono text-[11px] font-medium text-white backdrop-blur-sm">
                          {mode === 'camera' ? 'Câmera ao vivo' : 'Modo demonstração'}
                        </span>

                        {stage === 'ready' && (
                          <button
                            type="button"
                            onClick={handleReset}
                            className="rounded-lg bg-black/65 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm hover:bg-black"
                          >
                            Voltar
                          </button>
                        )}
                      </div>

                      {cameraError && stage === 'ready' && (
                        <div className="absolute inset-x-3 top-12 rounded-lg bg-black/80 px-3 py-2 text-[11px] text-white/90 backdrop-blur-sm">
                          {cameraError}
                        </div>
                      )}

                      {stage === 'ready' && (
                        <div className="absolute inset-x-4 bottom-4 flex flex-col items-center gap-2">
                          <button
                            type="button"
                            onClick={runPoseSequence}
                            className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#0F0F0F] shadow-md transition-transform hover:scale-[1.01] active:scale-[0.98]"
                          >
                            <Sparkles className="h-4 w-4 text-[#C89D6C]" />
                            <span>
                              {selectedLayout === 'tirinha'
                                ? 'Iniciar 3 Poses Agora'
                                : selectedLayout === 'polaroid'
                                ? 'Tirar Foto Polaroid Agora'
                                : 'Tirar Foto 10×15 Agora'}
                            </span>
                          </button>
                        </div>
                      )}

                      {stage === 'counting' && (
                        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/20">
                          <span className="rounded-lg bg-black/70 px-3 py-1 font-mono text-xs font-medium text-white backdrop-blur-sm">
                            {totalPoses > 1
                              ? `Pose ${currentPose} de ${totalPoses}`
                              : selectedLayout === 'polaroid'
                              ? 'Formato Polaroid'
                              : 'Foto Única 10×15 cm'}
                          </span>
                          <span className="mt-2 font-display text-7xl font-bold tabular-nums text-white drop-shadow-md">
                            {countdown}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Bottom Pose Thumbnail Strip Bar */}
                    {selectedLayout === 'tirinha' ? (
                      <div className="grid grid-cols-3 gap-2 border-t border-white/15 bg-[#141414] p-2.5">
                        {[0, 1, 2].map((slot) => {
                          const thumb = capturedPhotos[slot];
                          return (
                            <div
                              key={slot}
                              className={`relative aspect-[4/3] overflow-hidden rounded-md border ${
                                thumb
                                  ? 'border-white'
                                  : stage === 'counting' && currentPose === slot + 1
                                  ? 'border-[#C89D6C]'
                                  : 'border-white/20'
                              } bg-[#1F1F1F]`}
                            >
                              {thumb ? (
                                <img
                                  src={thumb}
                                  alt={`Miniatura pose ${slot + 1}`}
                                  className="h-full w-full object-cover"
                                />
                              ) : (
                                <div className="flex h-full items-center justify-center font-mono text-[11px] text-[#9E9E9E]">
                                  0{slot + 1}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="flex items-center justify-between border-t border-white/15 bg-[#141414] px-3.5 py-2.5 text-[11px] text-[#D1D5DB] font-mono">
                        <span>
                          {selectedLayout === 'polaroid'
                            ? 'Formato: Polaroid'
                            : 'Formato: Foto Única 10×15 cm'}
                        </span>
                        <span>{capturedPhotos[0] ? 'Capturada' : 'Aguardando'}</span>
                      </div>
                    )}
                  </div>
                )}

                {/* Stage 4 & 5: Printing & Final Output Screen */}
                {(stage === 'printing' || stage === 'done') && (
                  <div className="flex h-full flex-col items-center justify-between bg-[#F7F8FA] p-5 text-center text-[#0F0F0F]">
                    <div className="w-full">
                      <p className="font-mono text-[11px] font-semibold text-[#C89D6C]">
                        {stage === 'printing'
                          ? 'Processando impressão 10×15 cm...'
                          : 'Sessão concluída!'}
                      </p>
                      <h3 className="mt-1 font-display text-lg font-bold text-[#0F0F0F]">
                        {stage === 'printing'
                          ? 'Imprimindo na caixa de madeira'
                          : selectedLayout === 'tirinha'
                          ? 'Sua tirinha GoClick está pronta'
                          : selectedLayout === 'polaroid'
                          ? 'Sua Polaroid GoClick está pronta'
                          : 'Sua foto 10×15 cm está pronta'}
                      </h3>
                    </div>

                    <div className="my-3 flex flex-1 items-center justify-center overflow-hidden">
                      {stripDataUrl ? (
                        <img
                          src={stripDataUrl}
                          alt="Lembrança personalizada gerada pelo simulador GoClick"
                          className="max-h-[250px] w-auto rounded-lg border border-[#E5E7EB] shadow-sm"
                        />
                      ) : (
                        <div className="flex flex-col items-center gap-2 text-xs text-[#6B7280]">
                          <ShutterApertureMark className="h-8 w-8 animate-spin text-[#C89D6C]" />
                          <span>Montando arte personalizada...</span>
                        </div>
                      )}
                    </div>

                    <div className="w-full space-y-2">
                      <button
                        type="button"
                        disabled={!stripDataUrl}
                        onClick={handleDownloadStrip}
                        className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl bg-[#0F0F0F] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#262626] disabled:opacity-50"
                      >
                        <Download className="h-4 w-4" />
                        <span>
                          {selectedLayout === 'tirinha'
                            ? 'Baixar Minha Tirinha'
                            : selectedLayout === 'polaroid'
                            ? 'Baixar Minha Polaroid'
                            : 'Baixar Minha Foto 10×15'}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-xl border border-[#D1D5DB] bg-white px-4 py-2 text-xs font-semibold text-[#0F0F0F] hover:border-[#0F0F0F]"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        <span>Tirar Outra</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Black Tripod Base */}
            <div aria-hidden="true" className="flex flex-col items-center">
              <div className="h-6 w-5 bg-[#0F0F0F]" />
              <div className="relative h-12 w-48">
                <span className="absolute top-0 left-1/2 h-12 w-2 -translate-x-1/2 bg-[#0F0F0F]" />
                <span className="absolute top-0 left-1/2 h-12 w-2 -translate-x-1/2 origin-top -rotate-[32deg] rounded-b bg-[#0F0F0F]" />
                <span className="absolute top-0 left-1/2 h-12 w-2 -translate-x-1/2 origin-top rotate-[32deg] rounded-b bg-[#0F0F0F]" />
              </div>
            </div>
          </div>

          {/* Right Column: Matching Cubic Wooden Printer Station + Controls */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div className="rounded-2xl border border-[#E5E7EB] bg-[#F7F8FA] p-6">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0F0F0F]">
                <Video className="h-4 w-4 text-[#C89D6C]" />
                <span>Como funciona o simulador</span>
              </div>
              <ol className="mt-4 space-y-2.5 text-sm text-[#4B5563]">
                <li>
                  <strong className="font-semibold text-[#0F0F0F]">1.</strong> Escolha o formato desejado na tela inicial: <strong>Tirinhas (3 Poses)</strong>, <strong>Polaroid</strong> ou <strong>Foto Única 10×15 cm</strong>.
                </li>
                <li>
                  <strong className="font-semibold text-[#0F0F0F]">2.</strong> Toque para liberar a câmera ou use o modo demonstração e faça suas poses com flash.
                </li>
                <li>
                  <strong className="font-semibold text-[#0F0F0F]">3.</strong> Veja sua lembrança saindo da caixa de impressão em madeira e baixe no aparelho.
                </li>
              </ol>
            </div>

            {/* Matching Cubic Wooden Printer Box with Animated Print Slot */}
            <div className="flex flex-col items-center rounded-2xl border border-[#E5E7EB] bg-white p-6">
              <div className="mb-4 flex w-full items-center justify-between text-xs text-[#6B7280]">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#0F0F0F]">
                  <Printer className="h-4 w-4 text-[#C89D6C]" />
                  <span>Estação de Impressão em Madeira</span>
                </span>
                <span className="font-mono tabular-nums">10×15 cm</span>
              </div>

              <div className="relative w-56">
                <div className="rounded-xl border-2 border-[#A67C4E] bg-[#C89D6C] p-5 shadow-sm">
                  <p className="mb-3 text-center font-mono text-[10px] font-semibold tracking-wider text-[#3F2A14]">
                    GOCLICK PRINT STATION
                  </p>
                  <div className="h-4 w-full rounded bg-[#0F0F0F] shadow-inner" />

                  <div className="mt-4 space-y-1.5 opacity-35" aria-hidden="true">
                    {Array.from({ length: 4 }).map((_, i) => (
                      <div key={i} className="h-1 w-full rounded bg-[#5C3D1E]" />
                    ))}
                  </div>
                </div>

                {/* Animated Output Sliding Out of Slot */}
                <div className="relative -mt-[78px] flex justify-center overflow-hidden pt-2 min-h-[160px]">
                  {stripDataUrl ? (
                    <div
                      className={`transition-all duration-700 ease-out ${
                        stripEjected
                          ? 'translate-y-4 opacity-100'
                          : '-translate-y-24 opacity-0'
                      }`}
                    >
                      <img
                        src={stripDataUrl}
                        alt="Foto saindo da impressora de madeira GoClick"
                        className={`${
                          selectedLayout === 'tirinha' ? 'w-24' : 'w-28'
                        } rounded-md border border-[#E5E7EB] bg-white shadow-md`}
                      />
                    </div>
                  ) : (
                    <div className="mt-20 text-center text-xs text-[#9E9E9E]">
                      {stage === 'counting'
                        ? selectedLayout === 'tirinha'
                          ? 'Capturando as 3 poses...'
                          : selectedLayout === 'polaroid'
                          ? 'Capturando foto Polaroid...'
                          : 'Capturando foto 10×15 cm...'
                        : 'Sua lembrança aparecerá aqui após o clique.'}
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-4 flex w-full flex-col gap-2.5 border-t border-[#E5E7EB] pt-5">
                {stripDataUrl && (
                  <button
                    type="button"
                    onClick={handleDownloadStrip}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#0F0F0F] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#262626]"
                  >
                    <Download className="h-4 w-4" />
                    <span>
                      {selectedLayout === 'tirinha'
                        ? 'Baixar Minha Tirinha'
                        : selectedLayout === 'polaroid'
                        ? 'Baixar Minha Polaroid'
                        : 'Baixar Minha Foto 10×15'}
                    </span>
                  </button>
                )}

                <a
                  href={SIMULATOR_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-[#0F0F0F] bg-white px-5 py-3 text-sm font-semibold text-[#0F0F0F] transition-colors hover:bg-[#F7F8FA]"
                >
                  <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                  <span>Solicitar Orçamento para Meu Evento</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
