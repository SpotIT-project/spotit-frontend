import { useEffect, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Container,
  LinearProgress,
  Stack,
  Typography,
} from "@mui/material";
import { getPostsByStatus, getTopCategories } from "../services/analyticsService";
import { getErrorMessage } from "../services/apiClient";
import { statusLabel } from "../utils/postStatus";
import type { PostsByStatus, TopCategory } from "../types/api";

interface BarRowProps {
  label: string;
  value: number;
  max: number;
}

function BarRow({ label, value, max }: BarRowProps) {
  const percent = max > 0 ? (value / max) * 100 : 0;
  return (
    <Box sx={{ mb: 2 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.5 }}>
        <Typography variant="body2">{label}</Typography>
        <Typography variant="body2" sx={{ fontWeight: 600 }}>
          {value}
        </Typography>
      </Box>
      <LinearProgress variant="determinate" value={percent} sx={{ height: 8, borderRadius: 4 }} />
    </Box>
  );
}

export default function Dashboard() {
  const [byStatus, setByStatus] = useState<PostsByStatus[]>([]);
  const [topCategories, setTopCategories] = useState<TopCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([getPostsByStatus(), getTopCategories()])
      .then(([statusData, categoryData]) => {
        setByStatus(statusData);
        setTopCategories(categoryData);
      })
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, []);

  const statusMax = Math.max(1, ...byStatus.map((s) => s.count));
  const categoryMax = Math.max(1, ...topCategories.map((c) => c.postCount));

  return (
    <Container maxWidth="md" sx={{ py: 4, textAlign: "left" }}>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 600 }}>
        Panou de analiză
      </Typography>

      {loading && <Typography>Se încarcă...</Typography>}
      {error && <Typography color="error">{error}</Typography>}

      {!loading && !error && (
        <Stack spacing={3}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2 }}>
                Probleme după status
              </Typography>
              {byStatus.length === 0 && <Typography>Niciun raport.</Typography>}
              {byStatus.map((s) => (
                <BarRow
                  key={s.status}
                  label={statusLabel(s.status)}
                  value={s.count}
                  max={statusMax}
                />
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2 }}>
                Categorii populare
              </Typography>
              {topCategories.length === 0 && <Typography>Nicio categorie.</Typography>}
              {topCategories.map((c) => (
                <BarRow
                  key={c.categoryName}
                  label={c.categoryName}
                  value={c.postCount}
                  max={categoryMax}
                />
              ))}
            </CardContent>
          </Card>
        </Stack>
      )}
    </Container>
  );
}
