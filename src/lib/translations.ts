export type Language = 'ko' | 'en';

export const translations = {
  ko: {
    title: "SonicHands",
    subtitle: "AI 기반 음악 놀이터",
    howToPlay: "놀이 방법",
    ready: "준비되셨나요?",
    startBtn: "시작하기",
    onePlayer: "1인 모드",
    twoPlayers: "2인 모드",
    cameraError: "카메라 오류",
    cameraDenied: "카메라 접근이 거부되었거나 사용할 수 없습니다.",
    initializing: "AI 손 인식 초기화 중...",
    trackingActive: "손 인식 활성화",
    audioReady: "오디오 엔진 준비됨",
    instructions: [
      "카메라 접근을 허용하여 손을 추적합니다.",
      "손을 위아래로 움직여 음의 높낮이를 조절하세요.",
      "엄지와 검지를 맞대어(Pinch) 소리를 냅니다.",
      "드럼은 손을 아래로 빠르게 움직여 연주하세요."
    ],
    readyText: "악기를 선택하고 손짓으로 음악을 만들어보세요.",
    instruments: {
      piano: "피아노",
      drums: "드럼",
      violin: "바이올린",
      guitar: "기타",
      flute: "플루트",
      xylophone: "실로폰",
      synth: "신디",
      cello: "첼로"
    },
    drumZones: {
      kick: "킥",
      snare: "스네어",
      bass: "베이스",
      cymbal: "심벌"
    }
  },
  en: {
    title: "SonicHands",
    subtitle: "AI-Powered Musical Playground",
    howToPlay: "How to Play",
    ready: "Ready?",
    startBtn: "Start Experience",
    onePlayer: "1 Player",
    twoPlayers: "2 Players",
    cameraError: "Camera Error",
    cameraDenied: "Camera access denied or not available.",
    initializing: "Initializing AI Hand Tracking...",
    trackingActive: "Hand Tracking Active",
    audioReady: "Audio Engine Ready",
    instructions: [
      "Allow camera access to track your hands.",
      "Move your hand up/down to change pitch.",
      "Pinch thumb and index finger to play a note.",
      "For drums, move your hand down quickly."
    ],
    readyText: "Choose your instrument and start creating music with a wave.",
    instruments: {
      piano: "Piano",
      drums: "Drums",
      violin: "Violin",
      guitar: "Guitar",
      flute: "Flute",
      xylophone: "Xylo",
      synth: "Synth",
      cello: "Cello"
    },
    drumZones: {
      kick: "KICK",
      snare: "SNARE",
      bass: "BASS",
      cymbal: "CYMBAL"
    }
  }
};
