import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Container,
  Stack,
  Typography,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useNavigate } from "react-router-dom";
import VideoPlayer from "../../components/videoplayer/VideoPlayer";
import { movieSources } from "../../data/movieSources";
import type { MovieSource } from "../../types/movieSource";

type MovieDetails = {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  release_date: string;
};

export default function WatchPage() {
  const { movieId } = useParams<{ movieId: string }>();
  const navigate = useNavigate();
   const [movie, setMovie] = useState<MovieDetails | null>(null);
  const [selectedSource, setSelectedSource] =
    useState<MovieSource | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadMovie() {
      setLoading(true);
      setError("");
      setMovie(null);
      setSelectedSource(null);

      if (!movieId) {
        setError("Movie ID is missing.");
         setLoading(false);
        return;
      }

      // Demo route does not represent a real TMDB movie.
      if (movieId === "demo") {
        setSelectedSource(movieSources.demo.sources[0]);
        setLoading(false);
        return;
      }
       const apiKey = import.meta.env.VITE_TMDB_API_KEY;

      if (!apiKey) {
        setError("TMDB API key is not configured.");
        setLoading(false);
        return;
      }
      try {
        const response = await fetch(
          `https://api.themoviedb.org/3/movie/${movieId}?api_key=${apiKey}`
        );

        if (!response.ok) {
          throw new Error("Could not load movie details from TMDB.");
        }

        const data: MovieDetails = await response.json();
        if (cancelled) return;

        setMovie(data);

        const playable = movieSources[String(data.id)];

        if (playable?.sources.length) {
          setSelectedSource(playable.sources[0]);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Something went wrong."
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    void loadMovie();

    return () => {
      cancelled = true;
    };
  }, [movieId]);

  const demo = movieId === "demo";
  const playable = demo
    ? movieSources.demo
    : movie
      ? movieSources[String(movie.id)]
            : undefined;

  return (
    <Container maxWidth="lg" sx={{ py: 4, color: "white" }}>
      <Button
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate(-1)}
        sx={{ mb: 3 }}
      >
        Go back
      </Button>
       {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
          <CircularProgress />
        </Box>
      ) : error ? (
        <Alert severity="error">{error}</Alert>
      ) : (
        <Stack spacing={3}>
          <Typography variant="h4" component="h1" 
          sx={{fontWeight:700}}>
            {demo ? "Demo Movie" : movie?.title}
          </Typography>

            {movie?.overview && (
            <Typography color="text.secondary">
              {movie.overview}
            </Typography>
          )}

          {playable && selectedSource ? (
            <>
              {playable.sources.length > 1 && (
                 <Stack
                  direction="row"
                  spacing={1}
                  useFlexGap
                  sx={{
                    flexWrap:"wrap"
                  }}
                
                >
                  {playable.sources.map((source) => (
                    <Button
                      key={source.id}
                      variant={
                        selectedSource.id === source.id
                          ? "contained"
                          : "outlined"
                      }
                      onClick={() => setSelectedSource(source)}
                    >
                      {source.name}
                    </Button>
                  ))}
                </Stack>
              )}

              <VideoPlayer
                key={selectedSource.id}
                source={selectedSource}
              />
            </>
          ) : (
            <Alert severity="info">
              Streaming is not available for this movie yet.
              We have its movie details, but no playable source has
              been configured.
            </Alert>
          )}
        </Stack>
      )}
    </Container>
     );
}
