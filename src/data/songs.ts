import { Song } from '../types';
import cover1Img from '../assets/images/cover_1_anime_railroad_1786385510754.jpg';
import cover2Img from '../assets/images/cover_2_paper_boat_1786385528067.jpg';
import cover3Img from '../assets/images/cover_3_pastel_arches_1786385543188.jpg';
import cover4Img from '../assets/images/cover_4_concert_stage_1786385558202.jpg';
import cover5Img from '../assets/images/cover_5_glass_butterfly_1786385582917.jpg';

export const INITIAL_SONGS: Song[] = [
  {
    id: 'navi-01',
    title: '그날의 온도',
    artist: 'NAVI',
    genre: 'ORIGINAL',
    coverImage: cover1Img,
    duration: '03:45',
    durationSeconds: 225,
    releaseDate: '2025-11-14',
    views: 142000,
    likes: 8900,
    isOriginal: false,
    audioFreqs: [261.63, 329.63, 392.00, 493.88, 523.25], // C Major 7
    bpm: 88,
    key: 'C Major',
    description: '차가운 새벽 공기 속 따스했던 기억을 노래하는 NAVI의 대표 감성 곡.',
    lyrics: `차갑게 스쳐 간 바람 뒤로
남아있는 너의 그 온기
아직도 손끝에 맴돌아
스치는 기억을 잡으려 해

어둠이 짙어질수록
더 밝게 빛나는 기억의 조각
그날의 온도, 그날의 바람
영원히 내 안에 숨 쉰다`
  },
  {
    id: 'navi-02',
    title: '새벽의 결',
    artist: 'NAVI',
    genre: 'ORIGINAL',
    coverImage: cover2Img,
    duration: '03:12',
    durationSeconds: 192,
    releaseDate: '2025-12-01',
    views: 98000,
    likes: 6400,
    isOriginal: false,
    audioFreqs: [220.00, 261.63, 329.63, 392.00, 440.00], // A Minor
    bpm: 95,
    key: 'A Minor',
    description: '고요한 새벽 고요 속으로 퍼지는 섬세한 보컬 선율.',
    lyrics: `고요함이 내려앉은 밤
조용히 눈을 감으면
마음속 결을 따라 흐르는 소리

깊은 어둠 속을 지나
너에게 닿길 바라는 내 마음의 소리
새벽의 결을 따라 노래해`
  },
  {
    id: 'navi-03',
    title: '달이 지는 밤',
    artist: 'NAVI',
    genre: 'R&B',
    coverImage: cover3Img,
    duration: '04:02',
    durationSeconds: 242,
    releaseDate: '2025-10-20',
    views: 215000,
    likes: 12400,
    isOriginal: false,
    originalArtist: '헤이즈 (Heize)',
    audioFreqs: [174.61, 220.00, 261.63, 329.63, 349.23], // F Major 7
    bpm: 76,
    key: 'F Major',
    description: '서정적인 R&B 감성으로 재해석한 NAVI 특유의 몽환적 커버.',
    lyrics: `달이 지는 밤
너와 나의 거리도 멀어져 가고
어두운 하늘 끝에 차오르는 그리움

잡으려 할수록 멀어지는
너의 조각들을 모아
오늘 밤도 널 다짐해`
  },
  {
    id: 'navi-04',
    title: '흩어진 마음',
    artist: 'NAVI',
    genre: 'HIP-HOP',
    coverImage: cover4Img,
    duration: '03:28',
    durationSeconds: 208,
    releaseDate: '2025-09-05',
    views: 187000,
    likes: 10200,
    isOriginal: false,
    originalArtist: '창모 (CHANGMO)',
    audioFreqs: [146.83, 174.61, 220.00, 261.63, 293.66], // D Minor
    bpm: 120,
    key: 'D Minor',
    description: '비트와 멜로디가 조화롭게 어우러진 신나는 감성 히프합 레이어.',
    lyrics: `바람 타고 날아가 버린 마음
잡을 수 없는 수많은 밤
도시의 불빛 속 혼자 남은 날

흩어진 비트 위에 스며든 너
내 목소리로 널 불러봐`
  },
  {
    id: 'navi-05',
    title: '다시, 우리',
    artist: 'NAVI',
    genre: 'ORIGINAL',
    coverImage: cover5Img,
    duration: '03:50',
    durationSeconds: 230,
    releaseDate: '2026-01-10',
    views: 310000,
    likes: 19500,
    isOriginal: false,
    audioFreqs: [196.00, 246.94, 293.66, 392.00, 493.88], // G Major
    bpm: 102,
    key: 'G Major',
    description: '팬들에게 보내는 벅찬 감사와 유대의 메시지를 담은 발라드.',
    lyrics: `오랜 시간이 흘러도
변하지 않는 빛처럼
너와 내가 마주하는 순간

다시 만날 우리를 위해
노래하는 이 순간을 기억해`
  },
  {
    id: 'navi-06',
    title: '잠들지 않는 꿈',
    artist: 'NAVI',
    genre: 'J-POP',
    coverImage: cover1Img,
    duration: '04:15',
    durationSeconds: 255,
    releaseDate: '2026-02-01',
    views: 165000,
    likes: 9800,
    isOriginal: false,
    originalArtist: 'Yoasobi',
    audioFreqs: [220.00, 277.18, 329.63, 440.00, 554.37], // C# Minor
    bpm: 135,
    key: 'C# Minor',
    description: '빠르고 다이내믹한 애니메이션 스타일의 하이텐션 J-POP 커버 곡.',
    lyrics: `밤이 깊어갈수록 차오르는 열기
마음속 가득 퍼지는 리듬
절대 멈추지 않을 우리의 꿈

광활한 세계를 향해 날아가
나비처럼 피어나는 밤`
  },
  {
    id: 'navi-07',
    title: 'First Light (첫 빛)',
    artist: 'NAVI',
    genre: 'J-POP',
    coverImage: cover2Img,
    duration: '03:33',
    durationSeconds: 213,
    releaseDate: '2026-02-20',
    views: 124000,
    likes: 7200,
    isOriginal: false,
    originalArtist: 'Yurie Kokubu',
    audioFreqs: [261.63, 329.63, 392.00, 440.00],
    bpm: 118,
    key: 'E Major',
    description: '시티팝 감성을 한가득 담아낸 레트로 J-POP 라이브 퍼포먼스.',
    lyrics: `어스름한 도시 선율 위로
새겨지는 유리의 노래
첫빛을 맞이하는 우리들의 밤`
  },
  {
    id: 'navi-08',
    title: '시티 라디오 (City Radio)',
    artist: 'NAVI',
    genre: 'HIP-HOP',
    coverImage: cover3Img,
    duration: '03:05',
    durationSeconds: 185,
    releaseDate: '2026-03-01',
    views: 143000,
    likes: 8500,
    isOriginal: false,
    audioFreqs: [164.81, 196.00, 246.94, 293.66],
    bpm: 92,
    key: 'E Minor',
    description: '로파이 비트와 리드미컬한 플로우가 만난 감성 힙합 라디오 트랙.',
    lyrics: `주파수를 맞춰봐 89.1
너의 지친 밤을 위로해줄 NAVI의 소리`
  }
];
