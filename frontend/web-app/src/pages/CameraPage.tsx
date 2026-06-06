import { useRef, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { logEvidence } from '../services/api';

export default function CameraPage() {
  const navigate = useNavigate();
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [streamReady, setStreamReady] = useState(false);
  const [captured, setCaptured] = useState<string | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    startCamera();
    return () => stopCamera();
  }, []);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } },
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.onloadedmetadata = () => {
          videoRef.current?.play();
          setStreamReady(true);
        };
      }
    } catch (err) {
      console.error(err);
      alert('Camera access required for photo capture.');
    }
  };

  const stopCamera = () => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
  };

  const capture = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext('2d')?.drawImage(video, 0, 0);
    setCaptured(canvas.toDataURL('image/jpeg', 0.85));
    stopCamera();
  };

  const savePhoto = async () => {
    const filename = `photo_${Date.now()}.jpg`;
    try { await logEvidence('photo', filename); } catch (e) { console.error(e); }
    navigate('/evidence');
  };

  const retake = () => {
    setCaptured(null);
    setStreamReady(false);
    startCamera();
  };

  return (
    <div className="min-h-dvh flex flex-col" style={{ backgroundColor: '#000' }}>
      {/* Header */}
      <header className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-4 py-4 pt-safe">
        <button
          id="btn-close-camera"
          onClick={() => navigate(-1)}
          className="w-10 h-10 rounded-full flex items-center justify-center"
          style={{ backgroundColor: 'rgba(0,0,0,0.5)', color: '#fff' }}
        >
          <span className="material-symbols-outlined">close</span>
        </button>
        <div className="flex items-center gap-2 px-3 py-1 rounded-full" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--color-error)' }} />
          <span style={{ fontSize: '12px', color: '#fff', fontWeight: 600 }}>Secure Camera</span>
        </div>
        <div className="w-10" />
      </header>

      {/* Camera / Preview */}
      <div className="flex-1 relative flex items-center justify-center bg-black">
        {!captured ? (
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover"
            style={{ opacity: streamReady ? 1 : 0, transition: 'opacity 0.3s' }}
          />
        ) : (
          <img src={captured} alt="Captured" className="w-full h-full object-cover" />
        )}
        {!streamReady && !captured && (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="material-symbols-outlined animate-spin" style={{ fontSize: '40px', color: 'rgba(255,255,255,0.5)' }}>
              progress_activity
            </span>
          </div>
        )}
      </div>
      <canvas ref={canvasRef} className="hidden" />

      {/* Bottom controls */}
      <div
        className="flex items-center justify-around px-8 py-6 pb-safe"
        style={{ backgroundColor: 'rgba(0,0,0,0.85)' }}
      >
        {!captured ? (
          <>
            <button
              onClick={() => navigate('/evidence')}
              className="w-12 h-12 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: 'var(--color-surface-container)' }}
            >
              <span className="material-symbols-outlined" style={{ color: 'var(--color-on-surface-variant)' }}>photo_library</span>
            </button>
            <button
              id="btn-capture"
              onClick={capture}
              className="w-20 h-20 rounded-full flex items-center justify-center transition-all active:scale-90"
              style={{ backgroundColor: '#fff', border: '4px solid rgba(255,255,255,0.3)' }}
            />
            <button
              className="w-12 h-12 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: 'var(--color-surface-container)' }}
            >
              <span className="material-symbols-outlined" style={{ color: 'var(--color-on-surface-variant)' }}>flip_camera_android</span>
            </button>
          </>
        ) : (
          <>
            <button
              id="btn-retake"
              onClick={retake}
              className="flex-1 py-4 rounded-xl mr-3 transition-all active:scale-95"
              style={{ backgroundColor: 'var(--color-surface-container)', color: 'var(--color-on-surface)', fontSize: '15px', fontWeight: 500 }}
            >
              Retake
            </button>
            <button
              id="btn-save-photo"
              onClick={savePhoto}
              className="flex-1 py-4 rounded-xl transition-all active:scale-95"
              style={{ backgroundColor: 'var(--color-primary)', color: 'var(--color-on-primary)', fontSize: '15px', fontWeight: 600 }}
            >
              Save to Vault
            </button>
          </>
        )}
      </div>
    </div>
  );
}
