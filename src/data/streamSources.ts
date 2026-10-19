import type { MovieSourceMap } from "../types/movieSource";

export const streamSources: MovieSourceMap = {
    demo: [
        {
            id: "demo-hls",
            name: "Demo HLS Stream",
            type: "hls",
            url: "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8",
        }
    ]
}