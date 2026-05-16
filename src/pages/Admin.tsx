import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  MenuItem,
  Select,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import {
  addRoleClaim,
  assignRole,
  createRole,
  deleteRole,
  getPermissions,
  getRoles,
  getUsers,
  removeRoleClaim,
} from "../services/adminService";
import { getErrorMessage } from "../services/apiClient";
import type { Role, UserSummary } from "../types/api";

const ASSIGNABLE_ROLES = ["Admin", "CityHallEmployee", "Citizen"];
const BUILT_IN_ROLES = ["Admin", "CityHallEmployee", "Citizen"];

export default function Admin() {
  const [users, setUsers] = useState<UserSummary[]>([]);
  const [roles, setRoles] = useState<Role[]>([]);
  const [permissions, setPermissions] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");

  const [newRoleName, setNewRoleName] = useState("");
  const [claimSelections, setClaimSelections] = useState<Record<string, string>>({});

  const loadAll = () =>
    Promise.all([getUsers(), getRoles(), getPermissions()]).then(
      ([userData, roleData, permissionData]) => {
        setUsers(userData);
        setRoles(roleData);
        setPermissions(permissionData);
      },
    );

  useEffect(() => {
    loadAll()
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, []);

  const runAction = async (action: () => Promise<void>) => {
    setActionError("");
    try {
      await action();
      await loadAll();
    } catch (err) {
      setActionError(getErrorMessage(err));
    }
  };

  if (loading) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Typography>Se încarcă...</Typography>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Typography color="error">{error}</Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: 4, textAlign: "left" }}>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 600 }}>
        Administrare
      </Typography>

      {actionError && (
        <Typography color="error" sx={{ mb: 2 }}>
          {actionError}
        </Typography>
      )}

      <Stack spacing={3}>
        {/* Users */}
        <Card>
          <CardContent>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Utilizatori
            </Typography>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Nume</TableCell>
                  <TableCell>Email</TableCell>
                  <TableCell>Oraș</TableCell>
                  <TableCell>Rol</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {users.map((u) => (
                  <TableRow key={u.id}>
                    <TableCell>{u.fullName}</TableCell>
                    <TableCell>{u.email}</TableCell>
                    <TableCell>{u.city}</TableCell>
                    <TableCell>
                      <Select
                        size="small"
                        value={ASSIGNABLE_ROLES.includes(u.role) ? u.role : ""}
                        onChange={(e) =>
                          runAction(() => assignRole(u.id, e.target.value))
                        }
                      >
                        {ASSIGNABLE_ROLES.map((r) => (
                          <MenuItem key={r} value={r}>
                            {r}
                          </MenuItem>
                        ))}
                      </Select>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Roles */}
        <Card>
          <CardContent>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Roluri și permisiuni
            </Typography>

            <Stack spacing={2}>
              {roles.map((role) => (
                <Box key={role.name} sx={{ borderBottom: 1, borderColor: "divider", pb: 2 }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
                    <Typography sx={{ fontWeight: 600 }}>{role.name}</Typography>
                    {!BUILT_IN_ROLES.includes(role.name) && (
                      <Button
                        size="small"
                        color="error"
                        onClick={() => runAction(() => deleteRole(role.name))}
                      >
                        Șterge rol
                      </Button>
                    )}
                  </Box>

                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 1 }}>
                    {role.claims.length === 0 && (
                      <Typography variant="body2" color="text.secondary">
                        Nicio permisiune
                      </Typography>
                    )}
                    {role.claims.map((claim) => (
                      <Chip
                        key={claim}
                        label={claim}
                        onDelete={() =>
                          runAction(() => removeRoleClaim(role.name, claim))
                        }
                      />
                    ))}
                  </Box>

                  <Box sx={{ display: "flex", gap: 1 }}>
                    <Select
                      size="small"
                      displayEmpty
                      value={claimSelections[role.name] ?? ""}
                      onChange={(e) =>
                        setClaimSelections((prev) => ({
                          ...prev,
                          [role.name]: e.target.value,
                        }))
                      }
                      sx={{ minWidth: 200 }}
                    >
                      <MenuItem value="" disabled>
                        Alege o permisiune
                      </MenuItem>
                      {permissions
                        .filter((p) => !role.claims.includes(p))
                        .map((p) => (
                          <MenuItem key={p} value={p}>
                            {p}
                          </MenuItem>
                        ))}
                    </Select>
                    <Button
                      size="small"
                      variant="outlined"
                      disabled={!claimSelections[role.name]}
                      onClick={() =>
                        runAction(() =>
                          addRoleClaim(role.name, claimSelections[role.name]),
                        )
                      }
                    >
                      Adaugă
                    </Button>
                  </Box>
                </Box>
              ))}
            </Stack>

            <Box sx={{ display: "flex", gap: 1, mt: 2 }}>
              <TextField
                size="small"
                label="Nume rol nou"
                value={newRoleName}
                onChange={(e) => setNewRoleName(e.target.value)}
              />
              <Button
                variant="contained"
                disabled={!newRoleName.trim()}
                onClick={() =>
                  runAction(async () => {
                    await createRole(newRoleName.trim());
                    setNewRoleName("");
                  })
                }
              >
                Creează rol
              </Button>
            </Box>
          </CardContent>
        </Card>
      </Stack>
    </Container>
  );
}
