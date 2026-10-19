export type MovieSource = {
    id: string;
    name: string;
    type: "mp4" | "hls" | "embed";
    url: string;
};

export type MovieSourceMap = Record<string, MovieSource[]>;

export type PlayableMovie = {
    title: string;
    sources: MovieSource[];
};