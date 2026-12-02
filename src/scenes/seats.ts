// 법정 좌석 배치와 플레이스홀더 색. 이미지 키는 화자 문자열 그대로 두어 나중에 스프라이트로 교체한다.
import type { Speaker } from '../engine/scenario/schema';

export type SeatKey = Exclude<Speaker, 'thought'>;

export const FONT_STACK =
  '"Galmuri11", "DungGeunMo", "Noto Sans KR", "Apple SD Gothic Neo", "Malgun Gothic", "NanumGothic", "WenQuanYi Zen Hei", sans-serif';

/**
 * 판사 시점(법대에서 내려다봄), 법정 띠 640×150 논리 좌표. 재판장은 플레이어라 그리지 않는다(hidden).
 * 좌우 배치(검사 왼쪽, 변호인·피고인 오른쪽)는 임시 [확인필요].
 */
export const SEATS: Record<SeatKey, { x: number; y: number; label: string; color: number; hidden?: boolean; back?: boolean; scale?: number }> = {
  judge: { x: 320, y: 160, label: '재판장', color: 0x16171c, hidden: true },
  clerk: { x: 320, y: 140, label: '참여관', color: 0x2a2e38, back: true },
  prosecutor: { x: 92, y: 98, label: '검사', color: 0x2c3a4d },
  defense: { x: 520, y: 98, label: '변호인', color: 0x3d372e },
  defendant: { x: 566, y: 100, label: '피고인', color: 0x4e4e4e },
  witness: { x: 320, y: 92, label: '증인', color: 0x434a5a, scale: 1.5 },
};

export const SPRITE_W = 14;
export const SPRITE_H = 22;
/** 법정 띠 높이(논리 픽셀, 그리는 좌표). 그 아래는 HTML 대사 줄과 책상. */
export const COURT_H = 150;
/** 화면에서 법정 띠가 차지하는 높이. 그리는 좌표(150)를 카메라 확대로 키워 채운다(양옆은 조금 잘림). CSS .desk top과 맞춤. */
export const COURT_SCREEN_H = 170;

/** 패럴랙스: 먼 층(뒷벽·방청석)은 덜, 가까운 층(참여관·참여관석)은 더 움직인다. 가운데 층(사람·책상)은 1. */
export const FAR = 0.7;
export const NEAR = 1.3;
/** 배경 폭(논리 px). 화면에 보이는 폭(약 565)보다 넓게 그려 이동 폭을 키워도 가장자리가 비지 않게 한다(최종 그림도 이 폭으로). */
export const ROOM_W = 960;
/** 화자 쪽으로 고개를 돌리는 정도(논리 px). 사람·책상은 640 안에 있어 양옆 여유(약 37px) 안에 둔다. */
export const PAN_MAX = 12;
/** 화자 x → 카메라 가로 이동량. 화자가 없으면 0(정면). */
export const panX = (x: number | null): number =>
  x === null ? 0 : Math.round(Math.max(-1, Math.min(1, (x - 320) / 240)) * PAN_MAX);
