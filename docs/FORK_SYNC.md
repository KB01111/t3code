# Fork sync runbook (Helios Code)

Helios Code is an unofficial fork of the T3 Code source. This runbook keeps
upstream syncs mechanical and keeps fork-owned branding from being overwritten.

## One-time setup

```bash
git config merge.ours.driver true
```

`.gitattributes` marks fork-owned paths `merge=ours` (`README.md`, `brand/**`,
`packages/brand/**`, `scripts/check-brand-compliance.ts`, `docs/FORK_SYNC.md`),
so upstream merges keep the fork copy. **Caveat:** `README.md merge=ours` means
upstream README changes are _not_ ported automatically — port them manually
into the Helios branding after a sync.

## Sync procedure

1. Fetch upstream:

   ```bash
   git fetch upstream
   ```

2. Helios compose gate — verify the pinned Helios integration reconciles with
   the new upstream ref before merging:

   ```bash
   node integrations/helios-agent-cloud.mjs --ref upstream/main --check
   ```

   The gate checks the 33-path reconciliation noted in
   `integrations/helios-agent-cloud.mjs`: paths the Helios integration owns or
   patches must still apply against the target upstream ref. Do not merge
   until it passes (or the integration is updated and pinned to the new ref).

3. Merge upstream with an explicit merge commit:

   ```bash
   git merge --no-ff upstream/main
   ```

4. Re-run the brand and changed-file gates:

   ```bash
   node scripts/check-brand-compliance.ts   # or: vp run check:brand
   vp run check:changed
   ```

5. Commit any follow-up fixes (new upstream files often reintroduce upstream
   branding in user-visible surfaces — `check:brand` lists them as `file:line`).

## Verified base / pin status

- Verified base: `f1217dbc05` (the upstream sync reconciled and pinned in
  `68c4922c4a` / `05b89b3e32`).
- Latest upstream tip `5769aab5fc` is **pending external reconciliation**:
  run step 2 against it and update the Helios pin before merging.
