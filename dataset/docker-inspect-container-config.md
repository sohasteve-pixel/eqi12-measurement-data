# EQi12 Docker Compose container configuration provenance (`docker inspect`, CC BY 4.0)

**CSV**: [`EQi12_docker_inspect_container_config.csv`](EQi12_docker_inspect_container_config.csv) — 202 verbatim rows × 7 columns, RFC4180-validated, all fields quoted.

This dataset fills the **container runtime configuration layer** behind the Docker web-stack benchmark and recovery drill. It transcribes `docker/EQi12_Docker_Inspect.json` (40,761 bytes, three containers created 2026-07-11), including pinned image digests, port publishing scopes, health-check definitions and the last five health-check log entries per container, mount/volume state, restart policy, Compose provenance labels, and environment variables.

**Important**: this is a **configuration and health-check snapshot dataset, not a performance benchmark**. It contains no throughput, latency, CPU load or wattage reading. One test-only credential is deliberately redacted.

## Field dictionary

| Column | Meaning |
|---|---|
| `record_type` | Partition key: `CONTAINER_IDENTITY`, `STATE`, `RUNTIME_CONFIG`, `COMPOSE_PROVENANCE`, `ENV`, `ENV_REDACTED`, `HEALTH_LOG`. Do not merge or average across partitions. |
| `field` | `<compose-service>.<JSON key path>`, e.g. `eqi12-docker-test-web-1.NetworkSettings.Ports`. Array indices such as `Health.Log[0].Start` are preserved verbatim. |
| `value` | Verbatim value copied from the source JSON (booleans as `true`/`false`, compact JSON for arrays/objects, empty string where the source is empty). `[REDACTED]` only on the password row. |
| `source_file` | `docker/EQi12_Docker_Inspect.json` for every row. |
| `source_line` | 1-based physical line number within that container's own JSON block (scoped by `Id`), for direct verification. |
| `note` | Boundary or interpretation note; states explicitly what the value does **not** prove. |
| `grade` | `A` for verbatim transcription of our own EQi12 snapshot. No B or C extrapolations. |

## Three containers at a glance

| Container | Image (tag) | Published ports | Health check | Volume mounts |
|---|---|---|---|---|
| `eqi12-docker-test-web-1` | `nginx:alpine` (`NGINX_VERSION=1.31.2`) | `80/tcp` → `0.0.0.0:18080` and `:::18080` | `wget -qO- http://127.0.0.1/` every 10 s, 3 s timeout, 3 retries | none |
| `eqi12-docker-test-database-1` | `postgres:17-alpine` (`PG_VERSION=17.10`) | `5432/tcp` exposed but **not published** | `pg_isready -U postgres -d eqi12` every 10 s, 3 s timeout, 5 retries | anonymous local volume at `/var/lib/postgresql/data` |
| `eqi12-docker-test-cache-1` | `redis:8-alpine` (`REDIS_VERSION=8.8.0`) | `6379/tcp` exposed but **not published** | `redis-cli ping` every 10 s, 3 s timeout, 3 retries | none |

All three share network `eqi12-docker-test_default`, restart policy `unless-stopped`, `RestartCount: 0`, `Privileged: false`, no explicit memory/CPU limit (`HostConfig.Memory: 0`, `CpuShares: 0`), and `State.Health.Status: healthy` with five retained health-log entries.

## Citation (BibTeX)

```bibtex
@dataset{eqi12_docker_inspect_2026,
  title  = {Beelink EQi12 Docker Compose Container Configuration Provenance (docker inspect)},
  author = {homelabtoolkit.com},
  year   = {2026},
  month  = {12},
  note   = {CC BY 4.0; 202 verbatim rows from docker inspect of three containers (nginx:alpine, postgres:17-alpine, redis:8-alpine) captured 2026-07-11; one test-only password redacted},
  url    = {https://github.com/sohasteve-pixel/eqi12-measurement-data/blob/main/dataset/EQi12_docker_inspect_container_config.csv}
}
```

## A/B/C honesty boundary

- **A — directly observed on our EQi12**: every row is a verbatim transcription of our own `docker inspect` output, with per-container physical line numbers.
- **B — component-level, not application result**: none. Image versions and environment values are provenance, not performance.
- **C — not measured here**: web-server RPS, database TPS, Redis latency, container CPU/RAM usage and wall power are absent. Do not infer them from `healthy` or `RestartCount: 0`.

## Eight traps for anyone reusing this data

1. **Exposed is not published.** nginx `80/tcp` is bound to host `18080` on both IPv4 `0.0.0.0` and IPv6 `::`; PostgreSQL `5432/tcp` and Redis `6379/tcp` appear in `Config.ExposedPorts` with `NetworkSettings.Ports` = `null`, i.e. reachable only inside `eqi12-docker-test_default`.
2. **Health checks are a five-sample tail, not a stability run.** Each container retains exactly five `Health.Log` entries (~10 s apart, ~0.05–0.10 s each) from the moment of capture. Do not read "5/5 healthy" as hours or days of uptime.
3. **One credential is deliberately redacted.** `POSTGRES_PASSWORD` in the raw source is a test-only string; the public CSV stores `[REDACTED]`. Never copy example credentials into a real deployment.
4. **`HostConfig.Memory: 0` and `CpuShares: 0` mean "no explicit limit", not "zero resources".** Cgroup defaults apply.
5. **`State.FinishedAt: "0001-01-01T00:00:00Z"` is a Docker zero-time sentinel** for a running container, not a crash timestamp.
6. **Health-check `Start`/`End` are UTC (`Z`), while several lab logs use `-07:00` local time.** Do not align the two axes without converting offsets.
7. **Compose labels contain a machine-specific Windows path** (`C:\Users\yiluo\Documents\Codex\...\compose.yaml`). It documents provenance on the original host, not a portable layout.
8. **Pinned image digests differ from mutable tags.** `nginx:alpine`, `postgres:17-alpine` and `redis:8-alpine` are recorded alongside their exact `sha256:` digests; use the digest when reproducing.

## Related datasets

- [`docker-run-context-provenance.md`](docker-run-context-provenance.md) — pinned Jellyfin digest, 8 h vs 18 h run boundaries and `-07:00` offset context.
- [`container-recovery-drill.md`](container-recovery-drill.md) — restart/backup/restore drill across the same three-container stack.
- [`windows-port-audit-snapshot.md`](windows-port-audit-snapshot.md) — host-side listener and inbound firewall rule snapshot.

Data and logs: CC BY 4.0. Use freely with attribution to this repository or homelabtoolkit.com.
