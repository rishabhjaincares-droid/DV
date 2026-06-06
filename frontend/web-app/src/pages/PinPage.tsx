import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { registerUser, createIncident } from '../services/api';

type Phase = 'loading' | 'setSafe' | 'confirmSafe' | 'setDistress' | 'confirmDistress' | 'auth';

const PIN_LENGTH = 6;

const phaseInfo: Record<Phase, { title: string; subtitle: string; subtitleColor?: string }> = {
  loading:         { title: '',                   subtitle: '' },
  setSafe:         { title: 'Set your Safe PIN',      subtitle: 'Used for standard access to your vault.' },
  confirmSafe:     { title: 'Confirm Safe PIN',        subtitle: 'Re-enter your safe PIN to confirm.' },
  setDistress:     { title: 'Set your Distress PIN',  subtitle: 'Triggers stealth mode or wipes data.', subtitleColor: 'var(--color-error)' },
  confirmDistress: { title: 'Confirm Distress PIN',   subtitle: 'Re-enter your distress PIN.', subtitleColor: 'var(--color-error)' },
  auth:            { title: 'Secure Access',           subtitle: 'Enter your PIN to continue.' },
};

export default function PinPage() {
  const navigate = useNavigate();
  const [phase, setPhase] = useState<Phase>('loading');
  const [pin, setPin] = useState('');
  const [tempSafe, setTempSafe] = useState('');
  const [tempDistress, setTempDistress] = useState('');
  const [storedSafe, setStoredSafe] = useState('');
  const [storedDistress, setStoredDistress] = useState('');
  const [shake, setShake] = useState(false);

  useEffect(() => {
    const safe = localStorage.getItem('safePin');
    const distress = localStorage.getItem('distressPin');
    if (safe && distress) {
      setStoredSafe(safe);
      setStoredDistress(distress);
      setPhase('auth');
    } else {
      setPhase('setSafe');
    }
  }, []);

  const triggerShake = () => {
    setShake(true);
    setTimeout(() => setShake(false), 500);
  };

  const handleKey = (digit: string) => {
    if (pin.length >= PIN_LENGTH) return;
    const next = pin + digit;
    setPin(next);
    if (next.length === PIN_LENGTH) {
      setTimeout(() => processPin(next), 200);
    }
  };

  const handleDelete = () => setPin((p) => p.slice(0, -1));

  const processPin = async (entered: string) => {
    if (phase === 'setSafe') {
      setTempSafe(entered); setPin(''); setPhase('confirmSafe');
    } else if (phase === 'confirmSafe') {
      if (entered === tempSafe) { setPin(''); setPhase('setDistress'); }
      else { triggerShake(); setTempSafe(''); setPin(''); setPhase('setSafe'); }
    } else if (phase === 'setDistress') {
      if (entered === tempSafe) { triggerShake(); setPin(''); }
      else { setTempDistress(entered); setPin(''); setPhase('confirmDistress'); }
    } else if (phase === 'confirmDistress') {
      if (entered === tempDistress) {
        try {
          const accountId = 'USR-' + Math.floor(Math.random() * 1_000_000);
          const user = await registerUser(accountId, tempSafe, tempDistress);
          localStorage.setItem('user_id', user.id);
          localStorage.setItem('safePin', tempSafe);
          localStorage.setItem('distressPin', tempDistress);
          setStoredSafe(tempSafe); setStoredDistress(tempDistress);
          setPin(''); setPhase('auth');
        } catch {
          triggerShake(); setPin(''); setPhase('setDistress');
        }
      } else {
        triggerShake(); setTempDistress(''); setPin(''); setPhase('setDistress');
      }
    } else if (phase === 'auth') {
      if (entered === storedSafe) {
        setPin(''); navigate('/vault');
      } else if (entered === storedDistress) {
        setPin('');
        // Defense 1: Distress PIN triggers silent SOS and opens Decoy Vault
        createIncident('distress_pin').catch(console.error);
        navigate('/decoy');
      } else {
        triggerShake(); setPin('');
      }
    }
  };

  if (phase === 'loading') {
    return (
      <div className="min-h-dvh flex items-center justify-center" style={{ backgroundColor: 'var(--color-background)' }}>
        <span className="material-symbols-outlined animate-spin" style={{ color: 'var(--color-primary)', fontSize: '36px' }}>
          progress_activity
        </span>
      </div>
    );
  }

  const info = phaseInfo[phase];
  const digits = [1,2,3,4,5,6,7,8,9,null,0,'⌫'];

  return (
    <div
      className="min-h-dvh flex flex-col items-center justify-between px-5 py-10"
      style={{ backgroundColor: 'var(--color-background)' }}
    >
      {/* Header */}
      <div className="flex flex-col items-center text-center mt-4">
        <span
          className="material-symbols-outlined mb-4"
          style={{ fontSize: '32px', color: 'var(--color-primary)', fontVariationSettings: "'FILL' 1" }}
        >
          shield_lock
        </span>
        <h1
          className="font-bold mb-2 transition-all duration-200"
          style={{ fontSize: '24px', color: 'var(--color-on-surface)' }}
        >
          {info.title}
        </h1>
        <p style={{ fontSize: '14px', color: info.subtitleColor ?? 'var(--color-on-surface-variant)', minHeight: '20px' }}>
          {info.subtitle}
        </p>
      </div>

      {/* PIN dots */}
      <div className={`flex gap-4 my-8 ${shake ? 'animate-[shake_0.5s_ease-in-out]' : ''}`}
           style={{ animation: shake ? 'shake 0.5s ease-in-out' : undefined }}>
        {Array.from({ length: PIN_LENGTH }).map((_, i) => (
          <div
            key={i}
            className={`pin-dot w-4 h-4 rounded-full border-2 ${
              i < pin.length ? 'filled' : ''
            }`}
            style={i < pin.length ? {} : {
              backgroundColor: 'var(--color-surface-container-lowest)',
              borderColor: 'var(--color-outline-variant)',
            }}
          />
        ))}
      </div>

      {/* Keypad */}
      <div className="grid gap-y-5 gap-x-8 mb-6" style={{ gridTemplateColumns: 'repeat(3, 72px)' }}>
        {digits.map((d, idx) => {
          if (d === null) return <div key={idx} />;
          if (d === '⌫') {
            return (
              <button
                key={idx}
                id="btn-backspace"
                onClick={handleDelete}
                className="keypad-btn w-[72px] h-[72px] rounded-full flex items-center justify-center transition-all duration-150 mx-auto"
                style={{ color: 'var(--color-on-surface-variant)' }}
              >
                <span className="material-symbols-outlined" style={{ fontSize: '28px' }}>backspace</span>
              </button>
            );
          }
          return (
            <button
              key={idx}
              id={`btn-key-${d}`}
              onClick={() => handleKey(String(d))}
              className="keypad-btn w-[72px] h-[72px] rounded-full flex items-center justify-center font-light transition-all duration-150 mx-auto"
              style={{ fontSize: '32px', color: 'var(--color-on-surface)' }}
            >
              {d}
            </button>
          );
        })}
      </div>

      <p style={{ fontSize: '11px', color: 'var(--color-outline)', opacity: 0.6 }}>
        Secure Enclave Active
      </p>

      <style>{`
        @keyframes shake {
          0%,100% { transform: translateX(0); }
          20% { transform: translateX(-8px); }
          40% { transform: translateX(8px); }
          60% { transform: translateX(-6px); }
          80% { transform: translateX(6px); }
        }
      `}</style>
    </div>
  );
}
