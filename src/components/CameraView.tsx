import React, { useEffect, useRef, useState } from 'react';
import { handTracker } from '../lib/handTracker';
import { soundEngine, InstrumentType } from '../lib/audio';
import { motion, AnimatePresence } from 'motion/react';
import { Loader2, Camera, Users, User } from 'lucide-react';
import { translations, Language } from '../lib/translations';

interface CameraViewProps {
  mode: '1P' | '2P';
  lang: Language;
  instrument: InstrumentType;
}

export const CameraView: React.FC<CameraViewProps> = ({ mode, lang, instrument }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const t = translations[lang];

  useEffect(() => {
    let animationFrameId: number;

    const setup = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ 
          video: { width: 1280, height: 720, facingMode: 'user' } 
        });
        
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.onloadedmetadata = async () => {
            const numHands = mode === '1P' ? 2 : 4;
            await handTracker.initialize(numHands);
            handTracker.setVideo(videoRef.current!);
            setIsLoading(false);
            loop();
          };
        }
      } catch (err) {
        setError(t.cameraDenied);
        setIsLoading(false);
      }
    };

    const loop = () => {
      const results = handTracker.detect();
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');

      if (results && canvas && ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        drawZones(ctx, canvas.width, canvas.height, instrument);

        if (results.landmarks) {
          results.landmarks.forEach((landmarks, index) => {
            const thumbTip = landmarks[4];
            const indexTip = landmarks[8];
            const distance = Math.sqrt(
              Math.pow(thumbTip.x - indexTip.x, 2) + 
              Math.pow(thumbTip.y - indexTip.y, 2)
            );
            const isPinching = distance < 0.05;

            const x = (thumbTip.x + indexTip.x) / 2;
            const y = (thumbTip.y + indexTip.y) / 2;

            drawHand(ctx, landmarks, canvas.width, canvas.height, index, isPinching);
            soundEngine.playNote(index, x, y, isPinching);
          });
        }
      }
      animationFrameId = requestAnimationFrame(loop);
    };

    setup();

    return () => {
      cancelAnimationFrame(animationFrameId);
      const stream = videoRef.current?.srcObject as MediaStream;
      stream?.getTracks().forEach(track => track.stop());
    };
  }, [mode, t.cameraDenied, instrument]);

  const drawZones = (ctx: CanvasRenderingContext2D, w: number, h: number, inst: InstrumentType) => {
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 1;
    
    if (inst === 'drums') {
      const zones = [t.drumZones.kick, t.drumZones.snare, t.drumZones.bass, t.drumZones.cymbal];
      const zoneW = w / 4;
      
      for (let i = 0; i < 4; i++) {
        const x = zoneW * i;
        
        // Draw zone background
        ctx.fillStyle = `rgba(255, 255, 255, ${i % 2 === 0 ? 0.03 : 0.05})`;
        ctx.fillRect(x, 0, zoneW, h);

        // Draw zone border
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();

        // Draw zone label
        ctx.font = 'bold 24px Inter';
        ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.textAlign = 'center';
        ctx.fillText(zones[i], x + zoneW/2, h - 30);
      }
    } else {
      const notes = ['C', 'D', 'E', 'F', 'G', 'A', 'B', 'C'];
      const zoneH = h / 8;
      ctx.font = '12px Inter';
      ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
      ctx.textAlign = 'left';
      
      for (let i = 0; i < 8; i++) {
        const y = zoneH * i;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
        ctx.fillText(notes[7-i], 10, y + zoneH/2 + 5);
      }
    }
  };

  const drawHand = (ctx: CanvasRenderingContext2D, landmarks: any[], w: number, h: number, index: number, isPinching: boolean) => {
    const colors = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b'];
    const color = colors[index % colors.length];
    ctx.fillStyle = color;
    ctx.strokeStyle = 'white';
    ctx.lineWidth = 2;

    if (isPinching) {
      ctx.shadowBlur = 20;
      ctx.shadowColor = color;
    }

    landmarks.forEach(point => {
      ctx.beginPath();
      ctx.arc(point.x * w, point.y * h, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });
    
    ctx.shadowBlur = 0;
  };

  return (
    <div className="relative w-full aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10">
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="absolute inset-0 w-full h-full object-cover scale-x-[-1]"
      />
      <canvas
        ref={canvasRef}
        width={1280}
        height={720}
        className="absolute inset-0 w-full h-full scale-x-[-1]"
      />

      <AnimatePresence>
        {isLoading && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm z-10"
          >
            <Loader2 className="w-12 h-12 text-blue-500 animate-spin mb-4" />
            <p className="text-white font-medium">{t.initializing}</p>
          </motion.div>
        )}

        {error && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 flex flex-col items-center justify-center bg-red-900/80 backdrop-blur-sm z-10 p-6 text-center"
          >
            <Camera className="w-12 h-12 text-white mb-4" />
            <p className="text-white font-bold text-xl mb-2">{t.cameraError}</p>
            <p className="text-white/80">{error}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute top-4 right-4 flex gap-2">
        <div className="px-3 py-1 bg-black/50 backdrop-blur-md rounded-full border border-white/20 flex items-center gap-2">
          {mode === '1P' ? <User size={16} className="text-blue-400" /> : <Users size={16} className="text-red-400" />}
          <span className="text-white text-xs font-bold">{mode === '1P' ? t.onePlayer : t.twoPlayers}</span>
        </div>
      </div>
    </div>
  );
};
