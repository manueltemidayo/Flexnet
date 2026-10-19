import type { PlayableMovie } from "../types/movieSource";

export const movieSources: Record<string, PlayableMovie> = {
    demo: {
        title: "Demo Movie",
        sources: [
            {
                id: "demo-mp4",
        name: "Demo Player",
        type: "mp4",
        url: "https://archive.org/download/BigBuckBunny_124/Content/big_buck_bunny_720p_surround.mp4",
            },
        ],
    }
}
