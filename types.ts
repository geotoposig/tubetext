
export interface VideoSummary {
  title: string;
  summary: string;
  keyPoints: string[];
  mainConclusion: string;
  sources?: Array<{
    title: string;
    uri: string;
  }>;
}

export enum AppState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
