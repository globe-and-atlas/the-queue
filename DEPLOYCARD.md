# DeployCard

Generated: `2026-05-11T15:42:15.641620+00:00`
Project: `the-queue`
Profile: `dashboard-static`
Readiness: **needs-attention**

## Commands
- **health**: `python3 scripts/health_check.py`

## Environment
- Template present: `False`
- Local .env present: `False`
- Values read: `False`
- No environment variables detected.

## Ports
- No ports detected.

## Artifacts
### Directives
- `directives/_template.md`
- `directives/bootstrap_project.md`
- `directives/prompt_testing.md`
- `directives/run_loop.md`
- `directives/setup_loop.md`
- `directives/task_management.md`

### Tests
- No tests detected.

### Generated Outputs
- `DEPLOYCARD.md`
- `.tmp/deploycard.json`

## Gaps
- **medium**: No tests directory detected.
- **medium**: No test command detected.

## Source Signals
- `.env` values are intentionally excluded.
- Commands are inferred from `package.json`, Python files, Makefile, and health-check scripts.
- This card is deterministic and should be regenerated when project structure changes.
