export {};

declare global {
  interface Window {
    gtag: (
      command: string,
      targetId: string,
      config?: Record<string, unknown>
    ) => void;

    ym: (
      counterId: number,
      method: string,
      ...params: YandexMetricaParams[]
    ) => void;

    yandex_metrica_callbacks?: Array<() => void>;
  }
}

export type YandexMetricaInitOptions = {
  clickmap?: boolean;
  trackLinks?: boolean;
  accurateTrackBounce?: boolean | number;
  webvisor?: boolean;
  trackHash?: boolean;
  ecommerce?: boolean | string;
  params?: Record<string, unknown>;
  userParams?: Record<string, unknown>;
  triggerEvent?: boolean;
};

export type YandexMetricaGoalOptions = {
  callback?: () => void;
  ctx?: unknown;
};

export type YandexMetricaParams =
  | string
  | number
  | boolean
  | YandexMetricaInitOptions
  | YandexMetricaGoalOptions
  | Record<string, unknown>
  | Array<unknown>;
