export interface GitHubStatsData {
  username: string;
  profileUrl: string;
  publicRepos: number;
  contributionsLastYear: number;
  earnedStars: number;
  totalForks: number;
  followers: number;
  snapshotDate: string;
  heatmapLevels: string;
}

export const GITHUB_STATS: GitHubStatsData = {
  username: 'chethanhrx',
  profileUrl: 'https://github.com/chethanhrx',
  publicRepos: 45,
  contributionsLastYear: 1264,
  earnedStars: 108,
  totalForks: 11,
  followers: 11,
  snapshotDate: 'Dec 30, 2026',
  heatmapLevels:
    '00000000000000000001000000000000000000111110100010000000000001000111110000100000010000000001001111010001100000210000110001101110000101001000000000000000000000000010010110001110100101111000011011001100011110111211011100000111110000011111111111111111102110111011120010000010010000000000000034400000100000012431000000010100101110000000000000110000000111211110114411000001',
};
