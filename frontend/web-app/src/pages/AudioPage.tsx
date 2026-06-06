import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import TopAppBar from '../components/TopAppBar';
import BottomNav from '../components/BottomNav';
import { logEvidence } from '../services/api';

export default function AudioPage() {
  const navigate = useNavigate();
  const [recording, setRecording] = useState(false);
  const [timer, setTimer] = useState(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      mediaRecorderRef.current?.stop();
    };
  }, []);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream);
      mr.ondataavailable = (e) => { if (e.data.size > 0) chunksRef.current.push(e.data); };
      mr.start(100);
      mediaRecorderRef.current = mr;
      chunksRef.current = [];
      setRecording(true);
      intervalRef.current = setInterval(() => setTimer((t) => t + 1), 1000);
    } catch (err) {
      console.error(err);
      alert('Microphone access required for audio recording.');
    }
  };

  const stopRecording = async () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    mediaRecorderRef.current?.stop();
    mediaRecorderRef.current?.stream.getTracks().forEach((t) => t.stop());
    setRecording(false);
    setTimer(0);

    const filename = `audio_${Date.now()}.webm`;
    try {
      await logEvidence('audio', filename);
    } catch (e) {
      console.error('Backend logging failed', e);
    }
    navigate('/evidence');
  };

  const fmt = (s: number) => {
    const m = Math.floor(s / 60).toString().padStart(2, '0');
    const sec = (s % 60).toString().padStart(2, '0');
    return `${m}:${sec}`;
  };

  return (
    <div className="min-h-dvh flex flex-col" style={{ backgroundColor: 'var(--color-background)' }}>
      <TopAppBar title="Secure Audio Recorder" showBack showEmergency={false} showShieldIcon={false} />

      <main className="flex-1 flex flex-col items-center px-5 py-6 gap-6">
        {/* Recording status badge */}
        {recording && (
          <div
            className="flex items-center gap-2 px-4 py-2 rounded-full"
            style={{ backgroundColor: 'var(--color-surface-container-highest)', border: '1px solid var(--color-outline-variant)' }}
          >
            <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: 'var(--color-error)' }} />
            <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--color-on-surface-variant)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              REC {fmt(timer)}
            </span>
          </div>
        )}
        {!recording && (
          <p style={{ fontSize: '14px', color: 'var(--color-on-surface-variant)', textAlign: 'center', maxWidth: '260px' }}>
            Recording is saved directly to the encrypted vault.
          </p>
        )}

        {/* Timer */}
        <div
          className="font-light tabular-nums"
          style={{ fontSize: '56px', color: 'var(--color-on-surface)', letterSpacing: '-0.02em', lineHeight: 1 }}
        >
          {recording ? fmt(timer) : '00:00'}
        </div>

        {/* Waveform visualizer */}
        <div className="flex items-center justify-center gap-1 h-20 w-full max-w-xs overflow-hidden">
          {Array.from({ length: 28 }).map((_, i) => (
            <div
              key={i}
              className={`waveform-bar ${recording ? '' : 'idle'}`}
              style={{
                animationDelay: recording ? `${(i * 0.05) % 0.5}s` : undefined,
                animationDuration: recording ? `${0.5 + (i % 5) * 0.1}s` : undefined,
              }}
            />
          ))}
        </div>

        {/* Record button */}
        <div className="relative flex items-center justify-center w-32 h-32">
          {recording && (
            <div
              className="absolute w-full h-full rounded-full animate-ping"
              style={{ backgroundColor: 'rgba(255,180,171,0.15)' }}
            />
          )}
          <button
            id="btn-record-toggle"
            onClick={recording ? stopRecording : startRecording}
            className="relative z-10 w-20 h-20 rounded-full flex items-center justify-center transition-all duration-200 active:scale-90"
            style={{
              backgroundColor: recording ? 'var(--color-surface-container-highest)' : 'var(--color-error-container)',
              boxShadow: recording ? 'none' : '0 0 24px rgba(255,180,171,0.3)',
            }}
          >
            <span
              className="material-symbols-outlined"
              style={{
                fontSize: '36px',
                color: recording ? 'var(--color-on-surface-variant)' : 'var(--color-on-error-container)',
                fontVariationSettings: "'FILL' 1",
              }}
            >
              {recording ? 'stop' : 'mic'}
            </span>
          </button>
        </div>

        {/* Bottom actions */}
        {recording && (
          <div className="flex gap-4 w-full max-w-xs animate-fade-in">
            <button
              id="btn-pause"
              className="flex-1 flex flex-col items-center gap-1 py-3 rounded-xl transition-all active:scale-95"
              style={{ backgroundColor: 'var(--color-surface-container)', border: '1px solid var(--color-outline-variant)' }}
            >
              <span className="material-symbols-outlined" style={{ color: 'var(--color-on-surface-variant)', fontVariationSettings: "'FILL' 1" }}>pause</span>
              <span style={{ fontSize: '12px', color: 'var(--color-on-surface-variant)', fontWeight: 500 }}>Pause</span>
            </button>
            <button
              id="btn-save-encrypt"
              onClick={stopRecording}
              className="flex-1 flex flex-col items-center gap-1 py-3 rounded-xl transition-all active:scale-95"
              style={{ backgroundColor: 'var(--color-primary)', border: 'none' }}
            >
              <span className="material-symbols-outlined" style={{ color: 'var(--color-on-primary)', fontVariationSettings: "'FILL' 1" }}>lock</span>
              <span style={{ fontSize: '12px', color: 'var(--color-on-primary)', fontWeight: 600 }}>Save & Encrypt</span>
            </button>
          </div>
        )}
      </main>

      <BottomNav activeTab="evidence" />
    </div>
  );
}
