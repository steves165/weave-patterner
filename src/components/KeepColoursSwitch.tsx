import { Checkbox, FormControlLabel, Typography } from '@mui/material'
import { useId } from 'react'
import { useKeepColours } from '../keepColours'

/** The "Keep my colours" tick box, the same wherever a pattern comes in; the choice is remembered. */
export function KeepColoursSwitch() {
  const [on, setOn] = useKeepColours()
  const hint = useId()
  return (
    <FormControlLabel
      sx={{ alignItems: 'flex-start', mr: 0 }}
      control={
        <Checkbox
          checked={on}
          onChange={(e) => setOn(e.target.checked)}
          sx={{ mt: -0.75 }}
          slotProps={{ input: { 'aria-describedby': hint } }}
        />
      }
      label={
        <>
          <Typography component="span" variant="body2" sx={{ display: 'block', fontWeight: 600 }}>
            Keep my colours
          </Typography>
          <Typography id={hint} component="span" variant="caption" color="text.secondary">
            Use the warp and weft colours you have now, not the pattern's own
          </Typography>
        </>
      }
    />
  )
}
