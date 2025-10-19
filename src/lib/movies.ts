export type Movie = {
  id: string;
  title: string;
  year: number;
  voteAverage: number;
  posterUrl: string;
  backdropUrl?: string;
  overview?: string;
};

export const trending: Movie[] = [
  {
    id: "gorge",
    title: "The Gorge",
    year: 2024,
    voteAverage: 7.8,
    posterUrl: "/poster-gorge.jpg",
    backdropUrl: "/poster-gorge.jpg",
    overview:
      "Dua mantan prajurit terjebak konflik rahasia yang mengancam nyawa.",
  },
  {
    id: "red",
    title: "Reckless Red",
    year: 2023,
    voteAverage: 7.2,
    posterUrl: "/poster-red.jpg",
    overview: "Pelanggaran kecil berujung pada kejar-kejaran berbahaya.",
  },
  {
    id: "myc",
    title: "My Fault",
    year: 2023,
    voteAverage: 6.9,
    posterUrl: "/poster-myc.jpg",
  },
  // Tambah item lain jika perlu
];

export const newReleases: Movie[] = [
  {
    id: "nr1",
    title: "Enclave",
    year: 2024,
    voteAverage: 7.1,
    posterUrl: "/poster-red.jpg",
  },
  {
    id: "nr2",
    title: "Future Risk",
    year: 2024,
    voteAverage: 7.0,
    posterUrl: "/poster-gorge.jpg",
  },
  {
    id: "nr3",
    title: "My Fault: London",
    year: 2024,
    voteAverage: 6.8,
    posterUrl: "/poster-myc.jpg",
  },
  {
    id: "nr4",
    title: "Better Man",
    year: 2024,
    voteAverage: 6.7,
    posterUrl: "/poster-gorge.jpg",
  },
  {
    id: "nr5",
    title: "Crimson Bay",
    year: 2024,
    voteAverage: 6.5,
    posterUrl: "/poster-red.jpg",
  },
];

export const byId = (id: string) =>
  [...trending, ...newReleases].find((m) => m.id === id);
