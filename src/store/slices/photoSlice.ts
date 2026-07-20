import { generateId } from '../../services/ids';
import { runLocalQualityCheck } from '../../services/localQualityService';
import { cancelUpload, uploadPhoto } from '../../services/uploadService';
import type { PhotoEvidence } from '../../types/domain';
import { refreshInspection, nowIso } from '../helpers';
import type { GetState, PhotoSliceActions, PhotoSliceState, SetState } from '../types';

export function createPhotoSlice(
  set: SetState,
  get: GetState,
): PhotoSliceState & PhotoSliceActions {
  return {
    photos: [],

    addPhoto: (inspectionId, photoType, source, previewUrl) => {
      const photoId = generateId('photo');
      const state = get();

      const existingCurrent = state.photos.find(
        (p) => p.inspectionId === inspectionId && p.photoType === photoType && !p.isSuperseded,
      );

      const newPhoto: PhotoEvidence = {
        id: photoId,
        inspectionId,
        photoType,
        previewUrl,
        source,
        uploadStatus: 'LOCAL',
        uploadProgress: 0,
        aiResult: 'PENDING',
        supersedesPhotoId: existingCurrent?.id,
        createdAt: nowIso(),
        isSuperseded: false,
      };

      set((s) => ({
        photos: [
          ...s.photos.map((p) =>
            p.id === existingCurrent?.id ? { ...p, isSuperseded: true } : p,
          ),
          newPhoto,
        ],
        findings: s.findings.map((f) =>
          f.photoId === existingCurrent?.id ? { ...f, resolved: true } : f,
        ),
        inspections: s.inspections.map((i) =>
          i.id === inspectionId
            ? {
                ...i,
                photoIds: i.photoIds.includes(photoId) ? i.photoIds : [...i.photoIds, photoId],
                status: i.status === 'NOT_STARTED' ? 'IN_PROGRESS' : i.status,
                startedAt: i.startedAt ?? nowIso(),
              }
            : i,
        ),
      }));

      refreshInspection(get, set, inspectionId);
      get().startUpload(photoId);

      return photoId;
    },

    replacePhoto: (oldPhotoId, source, previewUrl) => {
      const oldPhoto = get().photos.find((p) => p.id === oldPhotoId);
      if (!oldPhoto) return undefined;
      return get().addPhoto(oldPhoto.inspectionId, oldPhoto.photoType, source, previewUrl);
    },

    removePhoto: (photoId) => {
      const photo = get().photos.find((p) => p.id === photoId);
      if (!photo || photo.uploadStatus !== 'LOCAL') return;

      cancelUpload(photoId);
      const inspectionId = photo.inspectionId;

      set((s) => ({
        photos: s.photos.filter((p) => p.id !== photoId),
        inspections: s.inspections.map((i) =>
          i.id === inspectionId
            ? { ...i, photoIds: i.photoIds.filter((id) => id !== photoId) }
            : i,
        ),
      }));

      refreshInspection(get, set, inspectionId);
    },

    startUpload: (photoId) => {
      const photo = get().photos.find((p) => p.id === photoId);
      if (!photo) return;
      if (photo.uploadStatus === 'UPLOADING' || photo.uploadStatus === 'UPLOADED') return;

      set((s) => ({
        photos: s.photos.map((p) =>
          p.id === photoId ? { ...p, uploadStatus: 'QUEUED', uploadProgress: 0 } : p,
        ),
      }));

      runLocalQualityCheck().then(() => {
        const current = get().photos.find((p) => p.id === photoId);
        if (!current || current.uploadStatus !== 'QUEUED') return;

        const scenario = get().demoControl.nextScenario;
        const shouldFail = scenario === 'NETWORK_FAILURE';

        set((s) => ({
          photos: s.photos.map((p) =>
            p.id === photoId ? { ...p, uploadStatus: 'UPLOADING', appliedScenario: scenario } : p,
          ),
          demoControl: { nextScenario: 'AUTO_PASS' },
        }));
        refreshInspection(get, set, photo.inspectionId);

        uploadPhoto(photoId, {
          shouldFail,
          onProgress: (progress) => {
            set((s) => ({
              photos: s.photos.map((p) => (p.id === photoId ? { ...p, uploadProgress: progress } : p)),
            }));
          },
        })
          .then(() => {
            set((s) => ({
              photos: s.photos.map((p) =>
                p.id === photoId ? { ...p, uploadStatus: 'UPLOADED', uploadProgress: 100 } : p,
              ),
            }));
            refreshInspection(get, set, photo.inspectionId);
            get().startAiAnalysis(photoId);
          })
          .catch(() => {
            set((s) => ({
              photos: s.photos.map((p) => (p.id === photoId ? { ...p, uploadStatus: 'FAILED' } : p)),
            }));
            refreshInspection(get, set, photo.inspectionId);
            get().pushNotification(
              'error',
              'Upload failed',
              'A simulated network error interrupted this upload. Use Retry to continue.',
            );
          });
      });
    },

    retryUpload: (photoId) => {
      const photo = get().photos.find((p) => p.id === photoId);
      if (!photo || photo.uploadStatus !== 'FAILED') return;

      set((s) => ({
        photos: s.photos.map((p) =>
          p.id === photoId ? { ...p, uploadStatus: 'UPLOADING', uploadProgress: 0 } : p,
        ),
      }));
      refreshInspection(get, set, photo.inspectionId);

      uploadPhoto(photoId, {
        shouldFail: false,
        onProgress: (progress) => {
          set((s) => ({
            photos: s.photos.map((p) => (p.id === photoId ? { ...p, uploadProgress: progress } : p)),
          }));
        },
      })
        .then(() => {
          set((s) => ({
            photos: s.photos.map((p) =>
              p.id === photoId ? { ...p, uploadStatus: 'UPLOADED', uploadProgress: 100 } : p,
            ),
          }));
          refreshInspection(get, set, photo.inspectionId);
          get().startAiAnalysis(photoId);
        })
        .catch(() => {
          set((s) => ({
            photos: s.photos.map((p) => (p.id === photoId ? { ...p, uploadStatus: 'FAILED' } : p)),
          }));
          refreshInspection(get, set, photo.inspectionId);
        });
    },
  };
}
