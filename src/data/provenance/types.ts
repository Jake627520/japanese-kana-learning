import { UnitId } from '../unitContract';

export interface CourseVideoReference {
  sourceId: string;
  unitId: UnitId;
  lessonOrdinal: number;
  canonicalFileName: string;
  displayName: string;
  durationSec: number;
  resolution: string;
  container: string;
  videoCodec: string;
  audioCodec: string;
  publishEligibility: 'LOCAL_ONLY';
}
