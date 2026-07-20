import { Button } from 'primereact/button';
import { useEffect, useRef, useState } from 'react';
import type { RequiredPhotoType } from '../../types/domain';
import { fileToDataUrl } from '../../utils/fileToDataUrl';
import { EvidenceDropZone } from './EvidenceDropZone';

export interface EvidenceCapturePanelProps {
  photoType: RequiredPhotoType;
  existingPreviewUrl?: string;
  onCapture: (source: 'CAMERA' | 'UPLOAD' | 'SAMPLE', previewUrl: string) => void;
}

export function EvidenceCapturePanel({ photoType, existingPreviewUrl, onCapture }: EvidenceCapturePanelProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);

  function stopCamera() {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    setCameraActive(false);
  }

  useEffect(() => stopCamera, [photoType.code]);

  async function startCamera() {
    setCameraError(null);
    if (!navigator.mediaDevices?.getUserMedia) {
      setCameraError('This browser does not support webcam capture. Use file upload or a sample image instead.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      streamRef.current = stream;
      setCameraActive(true);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
    } catch {
      setCameraError('Camera permission was denied or no camera is available.');
    }
  }

  function snapshot() {
    const video = videoRef.current;
    if (!video) return;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
    stopCamera();
    onCapture('CAMERA', dataUrl);
  }

  async function handleFiles(files: FileList) {
    const file = files[0];
    if (!file) return;
    const dataUrl = await fileToDataUrl(file);
    onCapture('UPLOAD', dataUrl);
  }

  function useSampleImage() {
    onCapture('SAMPLE', `/demo-images/${photoType.code}.svg`);
  }

  return (
    <div className="sf-surface" style={{ padding: '1rem' }}>
      <div style={{ fontWeight: 800, fontSize: '0.95rem' }}>{photoType.title}</div>
      <p className="sf-muted" style={{ fontSize: '0.82rem', marginTop: 4 }}>{photoType.instruction}</p>

      <div
        className="flex align-items-center justify-content-center"
        style={{
          height: 260,
          borderRadius: 12,
          background: '#000',
          overflow: 'hidden',
          border: '1px solid var(--sf-border)',
          marginTop: '0.75rem',
          position: 'relative',
        }}
      >
        {cameraActive ? (
          <video ref={videoRef} muted playsInline style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        ) : existingPreviewUrl ? (
          <img src={existingPreviewUrl} alt={photoType.title} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
        ) : (
          <div className="flex flex-column align-items-center gap-2 sf-muted">
            <i className="pi pi-image" style={{ fontSize: '2rem' }} />
            <span style={{ fontSize: '0.8rem' }}>No photo captured yet</span>
          </div>
        )}

        {/* framing guide overlay */}
        {(cameraActive || !existingPreviewUrl) && (
          <div
            style={{
              position: 'absolute',
              inset: 18,
              border: '2px dashed rgba(255,255,255,0.35)',
              borderRadius: 10,
              pointerEvents: 'none',
            }}
          />
        )}
      </div>

      <div className="flex flex-wrap gap-2 mt-3">
        {cameraActive ? (
          <>
            <Button label="Capture" icon="pi pi-camera" onClick={snapshot} />
            <Button label="Cancel" icon="pi pi-times" text onClick={stopCamera} />
          </>
        ) : (
          <Button label="Use webcam" icon="pi pi-video" outlined onClick={startCamera} />
        )}
        <Button label="Use sample image" icon="pi pi-images" outlined onClick={useSampleImage} />
      </div>
      {cameraError && (
        <p style={{ color: 'var(--sf-red)', fontSize: '0.78rem', marginTop: 6 }}>{cameraError}</p>
      )}

      <div className="mt-3">
        <EvidenceDropZone onFiles={handleFiles} />
      </div>
    </div>
  );
}
