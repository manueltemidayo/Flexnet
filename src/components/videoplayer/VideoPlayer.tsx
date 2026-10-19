
import { useEffect, useRef, useState } from "react";
import Hls from "hls.js";
import {
  Alert,
  Box,
  CircularProgress,
  Typography,
} from "@mui/material";
import type { MovieSource } from "../../types/movieSource";

type Props = {
  source: MovieSource;
};

export default function VideoPlayer({ source }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const video = videoRef.current;

    setError("");
    setLoading(true);

    if (!video || source.type === "embed") {
      setLoading(false);
      return;
    }

    let hls: Hls | undefined;

    const onReady = () => setLoading(false);
    const onError = () => {
      setLoading(false);
      setError(
        "This video could not be loaded. Try another source."
      );
    };

    video.addEventListener("loadedmetadata", onReady);
    video.addEventListener("error", onError);

    if (source.type === "hls") {
      if (video.canPlayType("application/vnd.apple.mpegurl")) {
        video.src = source.url;
      } else if (Hls.isSupported()) {
        hls = new Hls();
        hls.loadSource(source.url);
        hls.attachMedia(video);

        hls.on(Hls.Events.MANIFEST_PARSED, onReady);
        hls.on(Hls.Events.ERROR, (_event, data) => {
          if (data.fatal) {
            setLoading(false);
            setError("Unable to load this HLS stream.");
          }
        });
      } else {
        setError("HLS playback is not supported in this browser.");
        setLoading(false);
      }
    } else {
      video.src = source.url;
    }

    return () => {
      video.removeEventListener("loadedmetadata", onReady);
      video.removeEventListener("error", onError);
      hls?.destroy();
      video.pause();
      video.removeAttribute("src");
      video.load();
    };
  }, [source]);

  if (source.type === "embed") {
    return (
      <Box
        sx={{
          position: "relative",
          width: "100%",
          aspectRatio: "16 / 9",
          bgcolor: "#000",
          borderRadius: 2,
          overflow: "hidden",
        }}
      >
        <Box
          component="iframe"
          src={source.url}
          title={source.name}
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          sx={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            border: 0,
          }}
        />
      </Box>
    );
  }

  return (
    <Box>
      <Box
        sx={{
          position: "relative",
          bgcolor: "#000",
          borderRadius: 2,
          overflow: "hidden",
        }}
      >
        <Box
          component="video"
          ref={videoRef}
          controls
          playsInline
          preload="metadata"
          sx={{
            display: "block",
            width: "100%",
            aspectRatio: "16 / 9",
          }}
        />

        {loading && !error && (
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              display: "grid",
              placeItems: "center",
              pointerEvents: "none",
            }}
          >
            <CircularProgress />
          </Box>
        )}
      </Box>

      {error && (
        <Alert severity="error" sx={{ mt: 2 }}>
          {error}
        </Alert>
      )}

      <Typography variant="caption" color="text.secondary">
        Source: {source.name}
      </Typography>
    </Box>
  );
}