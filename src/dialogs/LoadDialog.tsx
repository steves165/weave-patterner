import CheckIcon from '@mui/icons-material/Check'
import CloseIcon from '@mui/icons-material/Close'
import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit'
import StarIcon from '@mui/icons-material/Star'
import StarBorderIcon from '@mui/icons-material/StarBorder'
import {
  Alert,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  TextField,
  Tooltip,
  Typography,
} from '@mui/material'
import { type ReactNode, useCallback, useEffect, useState } from 'react'
import { DialogTitle } from '../components/DialogTitle'
import { KeepColoursSwitch } from '../components/KeepColoursSwitch'
import { PatternThumb } from '../components/PatternThumb'
import { usePhone } from '../layout'
import { bringOver, moved, onNewAddress } from '../move'
import { MAX_PATTERNS, type PatternStore, type Saved, weaveStore } from '../storage'
import type { Draft } from '../weave'
import { BackupDialog } from './BackupDialog'

interface Props<T> {
  open: boolean
  /** Where patterns are saved: Weave Patterner's drafts unless given. */
  store?: PatternStore<T>
  /** A small picture of a pattern, and a line about it (both a weaving draft's unless given). */
  thumb?: (draft: T) => ReactNode
  describe?: (draft: T) => string
  onClose: () => void
  onLoad: (pattern: Saved<T>) => void
  /** Called when a pattern is renamed or deleted, so the app can keep its current name in sync. */
  onRenamed: (from: string, to: string | null) => void
  /** Patterns can be starred to be offered as presets (weaving drafts). */
  presets?: boolean
  /** Offers "Keep my colours" (weaving drafts): the app then loads the pattern in the current colours. */
  keepColours?: boolean
}

const weaveThumb = (d: unknown) => <PatternThumb draft={d as Draft} />
const weaveLine = (d: unknown) => {
  const draft = d as Draft
  return `${draft.shafts} shafts · ${draft.treadles} treadles · ${draft.ends}×${draft.picks}`
}

export function LoadDialog<T = Draft>({
  open,
  store = weaveStore as unknown as PatternStore<T>,
  thumb = weaveThumb,
  describe = weaveLine,
  onClose,
  onLoad,
  onRenamed,
  presets = false,
  keepColours = false,
}: Props<T>) {
  const phone = usePhone()
  const [patterns, setPatterns] = useState<Saved<T>[] | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [editing, setEditing] = useState<{ from: string; to: string } | null>(null)
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null)
  const [moving, setMoving] = useState(false)
  const [backup, setBackup] = useState(false)

  const refresh = useCallback(
    () =>
      store
        .listPatterns()
        .then(setPatterns)
        .catch((e) => setError(String(e?.message ?? e))),
    [store],
  )

  useEffect(() => {
    if (!open) return
    setError(null)
    setEditing(null)
    setConfirmDelete(null)
    refresh()
  }, [open, refresh])

  const run = async (fn: () => Promise<void>) => {
    setError(null)
    try {
      await fn()
      await refresh()
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e))
    }
  }

  const commitRename = () =>
    run(async () => {
      if (!editing) return
      const to = editing.to.trim()
      if (to && to !== editing.from) {
        await store.renamePattern(editing.from, to)
        onRenamed(editing.from, to)
      }
      setEditing(null)
    })

  const remove = (name: string) =>
    run(async () => {
      await store.deletePattern(name)
      onRenamed(name, null)
      setConfirmDelete(null)
    })

  return (
    <Dialog open={open} onClose={onClose} fullScreen={phone} fullWidth maxWidth="sm">
      <DialogTitle onClose={onClose}>
        Load pattern
        <Typography variant="body2" color="text.secondary">
          {patterns ? `${patterns.length} of ${MAX_PATTERNS} saved` : 'Loading…'}
        </Typography>
      </DialogTitle>
      <DialogContent dividers sx={{ p: 0 }}>
        {keepColours && patterns && patterns.length > 0 && (
          <Box sx={{ px: 2, pt: 1.5, pb: 0.5 }}>
            <KeepColoursSwitch />
          </Box>
        )}
        {error && (
          <Alert severity="error" sx={{ m: 2 }}>
            {error}
          </Alert>
        )}
        {patterns?.length === 0 && (
          <Typography color="text.secondary" sx={{ p: 3, textAlign: 'center' }}>
            No saved patterns yet. Use Save to store the current pattern.
            {onNewAddress() && !moved() && (
              <>
                <br />
                Saved patterns at the old address, steves165.github.io? Bring them here with From the old address.
              </>
            )}
          </Typography>
        )}
        <List disablePadding>
          {patterns?.map((p) =>
            editing?.from === p.name ? (
              <ListItem key={p.name} sx={{ gap: 2 }}>
                {thumb(p.draft)}
                <TextField
                  autoFocus
                  fullWidth
                  size="small"
                  label="Name"
                  value={editing.to}
                  onChange={(e) => setEditing({ ...editing, to: e.target.value })}
                  onFocus={(e) => e.target.select()}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') commitRename()
                    if (e.key === 'Escape') {
                      e.stopPropagation()
                      setEditing(null)
                    }
                  }}
                />
                <Tooltip title="Save name">
                  <IconButton onClick={commitRename} disabled={!editing.to.trim()}>
                    <CheckIcon />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Cancel">
                  <IconButton onClick={() => setEditing(null)}>
                    <CloseIcon />
                  </IconButton>
                </Tooltip>
              </ListItem>
            ) : (
              <ListItem
                key={p.name}
                disablePadding
                secondaryAction={
                  confirmDelete === p.name ? (
                    <Box sx={{ display: 'flex', gap: 1 }}>
                      <Button size="small" color="error" variant="contained" onClick={() => remove(p.name)}>
                        Delete
                      </Button>
                      <Button size="small" onClick={() => setConfirmDelete(null)}>
                        Keep
                      </Button>
                    </Box>
                  ) : (
                    <>
                      {presets && (
                        <Tooltip title={p.preset ? 'A preset: click to stop offering it' : 'Use as a preset'}>
                          <IconButton
                            aria-label={`Use ${p.name} as a preset`}
                            aria-pressed={Boolean(p.preset)}
                            onClick={() => run(() => store.setPreset(p.name, !p.preset))}
                            sx={{ color: p.preset ? 'warning.main' : undefined }}
                          >
                            {p.preset ? <StarIcon /> : <StarBorderIcon />}
                          </IconButton>
                        </Tooltip>
                      )}
                      <Tooltip title="Rename">
                        <IconButton onClick={() => setEditing({ from: p.name, to: p.name })}>
                          <EditIcon />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Delete">
                        <IconButton edge="end" onClick={() => setConfirmDelete(p.name)}>
                          <DeleteIcon />
                        </IconButton>
                      </Tooltip>
                    </>
                  )
                }
              >
                <ListItemButton onClick={() => onLoad(p)} sx={{ gap: 2, pr: presets ? 22 : 16 }}>
                  {thumb(p.draft)}
                  <ListItemText
                    primary={p.name}
                    secondary={`${p.preset ? 'Preset · ' : ''}${describe(p.draft)} · ${new Date(p.updatedAt).toLocaleString()}`}
                  />
                </ListItemButton>
              </ListItem>
            ),
          )}
        </List>
      </DialogContent>
      <DialogActions sx={{ flexWrap: 'wrap', gap: 1 }}>
        <Button onClick={() => setBackup(true)} sx={onNewAddress() ? undefined : { mr: 'auto' }}>
          Back up or restore…
        </Button>
        {onNewAddress() && (
          <Button
            disabled={moving}
            onClick={() => {
              setMoving(true)
              setError(null)
              bringOver().catch((e) => {
                setMoving(false)
                setError(e instanceof Error ? e.message : String(e))
              })
            }}
            sx={{ mr: 'auto' }}
          >
            {moving ? 'Bringing them over…' : 'From the old address…'}
          </Button>
        )}
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
      <BackupDialog open={backup} onClose={() => setBackup(false)} />
    </Dialog>
  )
}
