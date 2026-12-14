import type { Topic } from './types'

/** Weave Patterner's help: a guide to each part of the app, the shortcuts and a glossary. */
export const WEAVE_HELP: Topic[] = [
  {
    id: 'start',
    title: 'Getting started',
    summary: 'What a draft is, and how to make your first pattern',
    keywords: ['begin', 'new', 'basics', 'introduction', 'how to'],
    body: [
      {
        p: 'A weaving **draft** is the plan for a cloth. It has four parts, laid out the way weavers have drawn them for centuries:',
      },
      {
        list: [
          '**[[threading|Threading]]** (top): which shaft each warp thread (end) goes through.',
          '**[[tieup|Tie-up]]** (top right): which shafts each treadle lifts.',
          '**[[treadling|Treadling]]** (right): which treadle you press for each weft thread (pick).',
          '**[[drawdown|Drawdown]]** (the big grid): the cloth they make, worked out for you as you go.',
        ],
      },
      { h: 'Your first pattern' },
      {
        steps: [
          'Choose **New** in the pattern settings for empty grids, or start from the twill that opens the first time.',
          'Click boxes in the threading to put each end on a shaft. Try **Straight draw** in the bar above the draft and drag along the threading to fill it 1 2 3 4 1 2 3 4…',
          'Click boxes in the tie-up to choose which shafts each treadle lifts.',
          'Click a box in each row of the treadling to choose the treadle for that pick.',
          'Watch the drawdown change. Click any square in it to see exactly why it is warp or weft.',
          'Change the colours by clicking the colour strips along the top and right of the draft.',
          'Choose **Save** to keep it in this browser, or **Export** to download it.',
        ],
      },
      {
        tip: 'Press **F1** at any time for help with the part you are working on, or take [[tour|the tour]] for a one-minute walk round the screen.',
      },
    ],
  },
  {
    id: 'threading',
    title: 'Threading',
    summary: 'Putting each warp end on a shaft',
    keywords: ['ends', 'shafts', 'harness', 'draw in', 'straight draw', 'point draw'],
    body: [
      {
        p: 'Each column of the threading is one **end** (warp thread), and each row is a **shaft**. A filled box puts that end through a heddle on that shaft. Shaft 1 is the row next to the drawdown.',
      },
      {
        list: [
          'Click a box to put the end on that shaft (each end can be on one shaft). Click it again to leave the end unthreaded.',
          'Drag to fill several ends at once.',
          'Use [[drawing|Straight draw or Point draw]] to draw whole runs by dragging.',
          'The colour strip above the threading is the warp colours: click a swatch to change that end.',
          'The numbers along the top count the ends. Set how often they appear with **Ruler every** in the settings.',
        ],
      },
      {
        p: 'More threading tools (repeat, mirror, reverse, insert or delete ends, and named sequences such as advancing twills) are in **Tools › Sequence tools**.',
      },
      {
        tip: 'In Sequence tools, a custom sequence can turn and repeat: **1-4-2** is 1 2 3 4 3 2, and **3(1-4)** is 1 2 3 4 three times.',
      },
      {
        tip: 'Turn on **End 1 on the right** in the view settings if your loom is threaded from the right. It changes only how the draft is drawn.',
      },
    ],
  },
  {
    id: 'tieup',
    title: 'Tie-up',
    summary: 'Which shafts each treadle lifts',
    keywords: ['treadles', 'sinking shed', 'rising shed', 'lift plan', 'dobby'],
    body: [
      {
        p: 'Each column of the tie-up is a **treadle** and each row a **shaft**. A filled box means pressing that treadle lifts that shaft. Click or drag to change it.',
      },
      {
        list: [
          '**Shed › Sinking** (Loom settings): for counterbalance and countermarch looms where you tie the shafts that go down. The tie-up then shows the sinking shafts; the cloth is the same.',
          '**Loom type › Lift plan** (Loom settings): for table looms and dobby looms. There is no tie-up, and the treadling becomes a lift plan, marking the shafts lifted on each pick. See [[treadling|Treadling and lift plans]].',
        ],
      },
    ],
  },
  {
    id: 'treadling',
    title: 'Treadling and lift plans',
    summary: 'Which treadle (or shafts) each pick uses',
    keywords: ['picks', 'weft', 'lift plan', 'tromp as writ', 'dobby'],
    body: [
      {
        p: 'Each row of the treadling is one **pick** (a pass of the weft), read from the bottom up (or from the top, with **Pick 1 at the bottom** off in the view settings). Fill the box under the treadle to press for that pick. A pick can use several treadles at once.',
      },
      {
        list: [
          'With **Loom type › Lift plan** chosen in the Loom settings, the treadling is a **lift plan**: each row marks the shafts lifted for that pick, for table and dobby looms.',
          'Switching **Loom type** between **Treadles** and **Lift plan** converts the draft, keeping the same cloth and everything you drew on either. Back on treadles, your tie-up returns as it was, with a treadle added for any new shed from the lift plan. Undo goes back across a switch too.',
          '**Tools › Tromp as writ** treadles the pattern as it is threaded.',
          'The colour strip to the right of the treadling is the weft colours: click a swatch to change that pick.',
        ],
      },
    ],
  },
  {
    id: 'drawdown',
    title: 'The drawdown',
    summary: 'The cloth, worked out from the threading, tie-up and treadling',
    keywords: ['cloth', 'face', 'back', 'trace', 'fabric view', 'crosshair', 'draw', 'paint', 'fabric analysis'],
    body: [
      {
        p: 'Each square of the drawdown is where an end crosses a pick: warp colour where the warp is on top, weft colour where the weft is.',
      },
      {
        list: [
          '**Click a square** to trace it: the threading, tie-up and treadling boxes that decide it are outlined, with an explanation. Press Escape to stop.',
          '**Drawdown / Face / Back** (above the draft): the plain drawdown, or the face or back of the cloth as woven (they differ for double cloth and other layered weaves).',
          '**Fabric** (beside Drawdown / Face / Back) shades the squares like threads.',
          'Hover over the draft to see which end and pick you are on.',
          'The **Draw cloth** tool (with Click, Straight draw and Point draw above the draft) lets you click or drag across the drawdown to swap squares between warp and weft. Turning it on changes nothing; each square you draw changes only that square, using the shafts and treadles the draft already has: rethreading its end, moving its pick to another treadle, changing a box of the tie-up, or tying up a spare shaft or treadle. Only when every one of those would change other squares too does it add a shaft (and a treadle) for that square. A drag is one undo step, and shafts and treadles it tried and no longer needs are taken away again.',
        ],
      },
      { p: 'When you change the draft, the squares that changed glow for a moment so you can see what your edit did.' },
    ],
  },
  {
    id: 'drawing',
    title: 'Drawing tools',
    summary: 'Click, Straight draw, Point draw, Draw cloth and Select',
    keywords: ['straight', 'point', 'draw', 'drag', 'paint', 'select', 'copy', 'paste', 'selection'],
    body: [
      { p: 'The drawing tools above the draft change how clicking and dragging works:' },
      {
        list: [
          '**Click**: each box you click or drag over is set or cleared, one at a time.',
          '**Straight draw**: press a box and drag along to fill 1 2 3 4 1 2 3 4… Drag up the shafts to climb, down to descend.',
          '**Point draw**: as straight draw, but turning back at the top and bottom: 1 2 3 4 3 2 1…',
          '**Draw cloth**: click or drag on the drawdown to swap squares between warp and weft (see [[drawdown|The drawdown]]).',
          '**Select**: drag along the threading (or treadling) to select ends (or picks); Shift+click extends the selection. A bar above the draft then repeats, mirrors, reverses, copies, pastes, inserts or deletes them, and **More…** opens Sequence tools on them.',
        ],
      },
      {
        p: 'Clicking a single treadling box always toggles it, so a pick can use several treadles whichever tool is on.',
      },
      {
        tip: 'On a touch screen, swipes move around the pattern. Tap the brush button in the toolbar to drag-paint instead.',
      },
    ],
  },
  {
    id: 'colours',
    title: 'Colours',
    summary: 'Warp and weft colours, stripes, favourite colours and colourways',
    keywords: [
      'colour',
      'color',
      'stripes',
      'palette',
      'colourways',
      'houndstooth',
      'presets',
      'keep my colours',
      'plain weave',
      'tabby',
      'gingham',
      'glen check',
      'tattersall',
      'herringbone',
      'tartan',
      'check',
    ],
    body: [
      {
        list: [
          'Click a swatch in the colour strips (above the threading, right of the treadling) to change one end or pick.',
          'In the settings, choose a colour and **Set all warp** or **Set all weft** to colour every end or pick.',
          '**Colours and presets…** (settings, or Tools) makes stripe sequences, and 28 classic patterns with previews: plain weave, houndstooth, puppytooth, Glen check, gun club check, log cabin, gingham, buffalo check, windowpane, tattersall, basket check, hairline and pin stripes, herringbone, bird’s eye, denim, a broken-twill check, 2/2 twill, rosepath, goose-eye twill, an overshot diamond, Monk’s belt, M’s and O’s, summer and winter, shadow weave, honeycomb, and the Clan Cameron and Cameron of Erracht Ancient tartans. They start in the colour theme’s colours (dark, light and an accent); change them before choosing. The tartans keep their own colours. Your own presets are there too: star any saved pattern under **Load** to use it as one.',
          '**Keep my colours** (in **Colours and presets…**, **Load**, **New** and **Blocks**) keeps the warp and weft colours you have when a pattern comes in, so only the weave changes: your colour sequence carries on across its ends and picks. The choice is remembered, and is the same in all four places.',
          'A stripe you apply is remembered: it shows under **Colours** in the settings, where you can change its colours and thread counts, add or remove stripes, and drag stripes (by the handle, or with the arrow keys) into a new order; the warp or weft follows as you go. **Forget** stops showing it.',
          'Clicking any colour box opens the picker: **basic colours**, your **favourites** (save the colour you have with the star), and **palettes** saved from your favourites, each of which can be hidden or shown. **Edit** removes favourites, palettes or colours from them; **More colours…** opens your browser’s own colour picker. Favourites and palettes are kept in this browser, for all three apps.',
          '**Tools › Colourways** shows the same cloth in other colours side by side.',
          'Turn on **Thread colours in boxes** to fill threading and treadling boxes with their thread colour.',
        ],
      },
    ],
  },
  {
    id: 'blocks',
    title: 'Blocks of ends',
    summary: 'Name stretches of the threading, weave them as presets, and save them to reuse',
    keywords: ['blocks', 'block store', 'saved block', 'sections', 'picks', 'weft', 'preset', 'star'],
    body: [
      {
        p: 'Split the threading into named blocks (A, B, C… from end 1), shown in a strip above the draft. Drag along the strip to mark a block, or use the **Blocks** button above the draft.',
      },
      {
        list: [
          'Click a block label to rename it, change its ends, or remove it.',
          'The **save** button at the end of a block’s row keeps it in the block store on this device, warp and weft: its threading and warp colours, and how it weaves all the way down (its own shafts’ lifts, as a repeat) with its weft colours. Unnamed blocks are called "Saved block 1" and so on.',
          '**Put in** adds a saved block anywhere, and **Swap in** replaces a block with one: either way it weaves its pattern all the way down on shafts of its own (added as needed), without adding rows.',
          '**Weave as preset** weaves a block as any preset, built in or your own, all the way down: just the part of it that fills the block’s columns, on shafts of the block’s own (added if the rest of the pattern uses its shafts), and the preset’s treadling on every pick. Several blocks can each weave a different preset side by side; each different shed gets a treadle. The block takes the preset’s warp colours, unless **Keep my colours** is ticked; a block from the store put in or swapped in keeps the colours there too. The weft crosses every block, so one pattern’s weft colours go right across the cloth: the newest one woven, or the block you choose under **Weft colours from**. Choose **None** to stop a block weaving its pattern.',
          'To make your own presets, save a pattern, then star it under **Load**.',
        ],
      },
      { p: 'For block weaves such as overshot or summer and winter, see **Tools › Profile draft**.' },
    ],
  },
  {
    id: 'settings',
    title: 'Pattern settings',
    summary: 'Size, colours, view options and the pattern itself',
    keywords: [
      'size',
      'shafts',
      'treadles',
      'ends',
      'picks',
      'view',
      'cell size',
      'ruler',
      'reset',
      'trim',
      'clear',
      'theme',
      'halloween',
      'christmas',
      'seasonal',
      'colour theme',
    ],
    body: [
      {
        p: 'The settings are in the sidebar on the right (fold it away with **Hide**), or on phones and tablets in the **Pattern settings** sheet at the bottom.',
      },
      { h: 'Loom' },
      { p: 'Shafts, treadles, ends (warp threads) and picks (weft threads). Up to 128 shafts and treadles.' },
      {
        terms: [
          [
            'Loom type',
            '**Treadles** for floor looms (a tie-up and treadling), or **Lift plan** for table and dobby looms (no tie-up).',
          ],
          [
            'Shed',
            '**Rising** if the tie-up marks the shafts that go up; **Sinking** for countermarch and counterbalance looms.',
          ],
        ],
      },
      {
        tip: '**Colour themes** are under **Theme** at the bottom of the page, beside Help (on phones, at the bottom of this sheet): **Seasonal**, which follows the time of year (with Easter, Halloween and Christmas when it’s time), or any one of Spring, Summer, Autumn, Winter, Easter, Halloween, Christmas or the green Rachel’s Theme <3, in place of the pink. New patterns start in the theme’s colours; patterns you have keep theirs. Knit Patterner uses the same choice.',
      },
      { h: 'View' },
      {
        terms: [
          ['Cell size', 'How big the boxes are.'],
          ['Ruler every', 'Number every this many ends and picks (0 for none).'],
          ['Thread colours in boxes', 'Fill threading and treadling boxes with their colour.'],
          ['End 1 on the right', 'Draw the draft mirrored, as for looms threaded from the right.'],
          ['Pick 1 at the bottom', 'Number the picks upwards from the bottom, for drafts read from the bottom up.'],
          ['Numbers in boxes', 'Show the shaft or treadle number in filled boxes.'],
          ['Threading below', 'Put the threading and tie-up under the drawdown.'],
        ],
      },
      { h: 'Pattern' },
      {
        list: [
          '**Trim to one repeat**: cut the draft down to the smallest repeat.',
          '**Fill with repeat**: draw one repeat of the threading and treadling, then fill the empty ends and picks after it with copies.',
          '**Add tabby…**: put a plain weave pick after every pick, alternately lifting shafts 1, 3, 5… and 2, 4, 6…, so each tabby pick is the opposite shed to the one before. On treadles it adds two tabby treadles (or uses ones already tied that way). Each tabby pick is woven in the colour of the pick before it, or choose **One colour** for them all (it starts as the main warp colour).',
          '**Clear…**: empty the threading, the tie-up or the treadling (lift plan) on its own, or all of them.',
          '**Reset**: undo everything since the pattern was opened or saved.',
          '**New** (also in the file bar): a new pattern, choosing the loom type, shafts, treadles and size, and whether to start with empty grids or a twill.',
        ],
      },
    ],
  },
  {
    id: 'checks',
    title: 'Floats, edges and repeats',
    summary: 'What the status bar at the bottom tells you',
    keywords: [
      'floats',
      'selvedge',
      'edges',
      'unwoven',
      'repeat',
      'status',
      'fix',
      'warning',
      'floating selvedge',
      'shuttle',
    ],
    body: [
      { p: 'The bar along the bottom checks the cloth as you design:' },
      {
        list: [
          '**Longest floats**: the most ends (warp) or picks (weft) a thread passes over without interlacing. Long floats snag. Turn on **Highlight floats longer than** in the settings to see them striped black and white in the drawdown.',
          '**Not woven in**: threads that never go over and under, so would fall out.',
          '**Edges**: whether the weft catches the edge end at each turn. If not, use a floating selvedge or change the edge threading.',
        ],
      },
      {
        p: 'Click a warning (it says **Fix…**) to see why it happens, how to fix it by hand, and suggested fixes to apply in one step:',
      },
      {
        list: [
          '**Not woven in**: rethread the ends onto a shaft that weaves, following on from the threading; leave them unthreaded; or move picks onto a treadle that weaves.',
          '**Edges**: start the shuttle from the other side, weave with floating selvedges, or add a selvedge end at each edge threaded to catch the weft, leaving the pattern as it is.',
          '**Long floats**: show them in the drawdown, or allow floats that long.',
        ],
      },
      {
        tip: 'Fixes that change the draft can be undone with **Ctrl+Z**. With floating selvedges on, the bar says so; click it to turn them off.',
      },
      {
        p: 'The repeat (the smallest part that repeats) is shown in the Pattern settings, with **Trim to one repeat**.',
      },
    ],
  },
  {
    id: 'paper',
    title: 'Drawing on paper',
    summary: 'Print a grid, colour it in by hand, and scan or photograph it back in',
    keywords: ['paper', 'print', 'scan', 'photo', 'camera', 'qr code', 'draw by hand', 'pen', 'pencil', 'graph paper'],
    body: [
      {
        p: '**Tools › Draw on paper…** prints a sheet to design on by hand, then reads it back as a new pattern, in the colours you used.',
      },
      {
        steps: [
          'Under **1. Print a sheet**, give it a name and choose how many ends (across) and picks (down) the grid has, and the paper. The preview shows the sheet; the squares get as big as the paper allows (turning it sideways for wide grids).',
          '**Print** it, or **Download PDF** to print later, at 100% (actual size): the 10 cm scale at the bottom checks it.',
          'Fill in each square where the warp shows on top, and leave weft squares blank. Colour the strip above the grid with each end’s warp colour and the strip on the right with each pick’s weft colour, or leave them blank. Felt tips, coloured pencils or a dark pencil all work.',
          'Under **2. Read it back**, choose a scan, or **Take a photo** of the whole page, flat and in good light. The QR code says which sheet it is and its name; the corner squares line it up, even photographed at an angle.',
          'Check the preview, then **Open as a new pattern**. The threading, tie-up and treadling are worked out from what you drew, with as few shafts and treadles as it needs. Use **Save** to keep it.',
        ],
      },
      {
        tip: 'Colour whole drawings too: colour the weft squares in their weft colour and fill in the strips, and squares coloured like their pick’s weft are read as weft. Keep the corner squares and the QR code clean.',
      },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    summary: 'Every tool in the Tools menu, and what it does',
    keywords: [
      'tools',
      'menu',
      'profile',
      'double cloth',
      'picture',
      'twill',
      'echo',
      'variations',
      'transform',
      'calculator',
    ],
    body: [
      {
        p: 'Open **Tools** in the toolbar. Type in the box at the top of the menu to find a tool by name. Everyday edits are on the draft itself: the drawing tools and **Select** above it (see [[drawing|Drawing tools]]), and the loom type in the Loom settings.',
      },
      {
        terms: [
          ['Sequence tools', 'Fill, repeat, mirror, reverse, insert or delete ends and picks; copy and paste them.'],
          ['Tromp as writ', 'Treadle as threaded.'],
          ['Transform draft', 'Turn 90°, swap face and back, flip, or move the repeat.'],
          ['Colours and presets', 'Stripe sequences and classic colour patterns.'],
          [
            'Draw on paper',
            'Print a grid to colour in by hand, then scan or photograph it and open it as a new pattern (see [[paper|Drawing on paper]]).',
          ],
          ['Profile draft', 'Design in blocks: overshot, summer and winter, lace, crackle, turned twill and more.'],
          ['Double cloth', 'Two layers: separate, a tube, double width, or blocks that swap faces.'],
          ['Picture to draft', 'Turn a picture into blocks and a draft.'],
          [
            'Twill generator',
            'A twill from up/down counts (2/2, 3/1, 2/1/1/2…): plain or advanced, Z or S, with a straight, point or broken threading and treadling, or the ones you have.',
          ],
          ['Echo weave', 'A design line threaded with its echo, in two colours.'],
          ['Variations', 'The same threading with other tie-ups (plain weave, twills, satins) and treadlings.'],
          ['Colourways', 'The same cloth in other colours.'],
          ['Cloth report', 'Warp and weft faces, interlacing, floats and firmness.'],
          ['Warp winding plan', 'Colour order for the warping board, in bouts.'],
          ['Warp calculator', 'Warp length, width in the reed and yarn per colour.'],
          ['Yarn library', 'Your yarns, with grist and price, matched by colour.'],
          ['Rigid heddle', 'Weave this draft on a rigid heddle loom with pick-up sticks.'],
          ['Drawloom', 'Damask and other pattern-harness designs.'],
          ['Tablet weaving', 'Design card-woven bands.'],
        ],
      },
    ],
  },
  {
    id: 'weaving',
    title: 'Weaving at the loom',
    summary: 'Step through the picks, or thread the loom end by end',
    keywords: ['start weaving', 'loom', 'weaving mode', 'threading mode', 'chime', 'progress'],
    body: [
      {
        p: '**Start weaving** opens a big, clear view to keep beside the loom. It shows the treadle (or shafts) for each pick in large type, the weft colour, and warns when the weft changes.',
      },
      {
        list: [
          'Press **Next pick** (or Space, or the arrow keys) after each pick.',
          'Switch to **Thread** to thread the loom end by end, with the shaft and heddle count for each.',
          'Your place is remembered for each pattern.',
          'Turn on the chime to hear when the weft colour changes.',
        ],
      },
    ],
  },
  {
    id: '3d',
    title: '3D cloth',
    summary: 'See the cloth in 3D, woven, or made up into things',
    keywords: ['3d', 'preview', 'sofa', 'rug', 'tapestry', 'coat', 'skirt', 'draped'],
    body: [
      {
        p: '**3D cloth** shows the threads crossing over and under. Drag to turn it, scroll or pinch to zoom.',
      },
      {
        list: [
          '**Show as**: flat, draped, a cushion or rolled; or made up as a sofa, rug, tapestry, coat or skirt at the cloth’s real size.',
          '**Weave it** animates the weaving pick by pick.',
          '**Show back** turns the cloth over.',
          'Thread thickness and spacing come from the warp calculator’s sett and the yarns in your yarn library.',
          '**Save image** downloads a picture.',
        ],
      },
    ],
  },
  {
    id: 'files',
    title: 'Saving, sharing and printing',
    summary: 'Save in the browser, export files, share links and print',
    keywords: [
      'backup',
      'restore',
      'new device',
      'transfer',
      'save',
      'load',
      'export',
      'import',
      'wif',
      'print',
      'qr code',
      'share',
      'link',
      'instagram',
      'pinterest',
      'facebook',
      'social',
      'png',
      'svg',
      'bmp',
      'bitmap',
      'jacquard',
      'tc2',
    ],
    body: [
      {
        list: [
          '**Save** keeps the pattern in this browser, by name (up to 200). **Load** opens, renames or deletes them.',
          'The pattern you are working on is kept automatically, so it is still there next time.',
          '**Load › Back up or restore…** saves every pattern from Weave, Knit and Sew Patterner, with your colours and settings, to one file. Restore it in any browser, such as on a new computer or phone, to bring your patterns there: they are added beside the ones already saved.',
          '**Export**: a pattern file (.weave.json), WIF for weaving software and computer looms, a WIF lift plan for dobby looms, or a PNG or SVG picture.',
          '**Export › Bitmap (BMP)**: the cloth one pixel per crossing, as on screen (pick 1 at the top). **Black and white** (black where the warp is up) is what jacquard looms such as the TC2 read; **colours** uses the thread colours.',
          '**Share** makes a link that opens the pattern for anyone, to copy or send to Pinterest, Facebook, X, WhatsApp or email (on a phone, through its share menu). It also makes a picture of the cloth: square for Instagram, tall for Pinterest.',
          'Instagram only takes posts from its app: download the picture (or share it, on a phone) and post it there.',
          '**Import** opens a .weave.json or .wif file.',
          '**Print** prints a page in the app’s style: the name, a picture of the cloth (drawn the way the drawdown is shown, and the same way up; leave it off with **Picture of the cloth**), its colours and the full draft. Add a **QR code** that opens the pattern in Weave Patterner when scanned with a phone’s camera, and written threading and treadling lists if you like.',
        ],
      },
      {
        tip: 'Patterns saved in the browser stay on this device. Export them to keep a copy or move them to another device.',
      },
    ],
  },
  {
    id: 'shortcuts',
    title: 'Keyboard shortcuts',
    summary: 'Keys that save time',
    keywords: ['keys', 'keyboard', 'shortcuts', 'undo', 'redo', 'f1', 'accessibility'],
    body: [
      {
        keys: [
          ['F1', 'Help with what you are working on.'],
          ['?', 'These shortcuts.'],
          ['Ctrl + Z', 'Undo (⌘ Z on a Mac).'],
          ['Ctrl + Shift + Z or Ctrl + Y', 'Redo.'],
          ['Tab', 'Move between the threading, tie-up, treadling and controls.'],
          ['← → ↑ ↓', 'Move around a grid.'],
          ['Space or Enter', 'Set or clear the box you are on.'],
          ['Escape', 'Stop tracing a drawdown square; clear the selection; close a dialog.'],
          [
            'Ctrl + C, Ctrl + X, Ctrl + V',
            'Copy, cut or paste the selected ends or picks (paste goes at the selection, or the end or pick under the mouse).',
          ],
          ['Insert', 'Insert empty ends or picks before the selection, or one before the end or pick under the mouse.'],
          ['Delete', 'Delete the selected ends or picks, or the end or pick under the mouse.'],
        ],
      },
      { p: 'In weaving mode, Space and the arrow keys move between picks.' },
    ],
  },
  {
    id: 'accessibility',
    title: 'Accessibility',
    summary: 'Using Weave Patterner with a keyboard, a screen reader or high contrast',
    keywords: ['accessibility', 'a11y', 'screen reader', 'keyboard', 'contrast', 'motion', 'zoom', 'blind'],
    body: [
      {
        p: 'Everything in Weave Patterner can be done from the keyboard, and it is tested with automated accessibility checks.',
      },
      {
        list: [
          '**Skip to the draft:** the first thing Tab reaches. Press Enter to jump past the toolbar.',
          '**Grids:** Tab into the threading, tie-up or treadling, move with the arrow keys, and press Space to set or clear a box. Each box is read out as, say, “End 3, shaft 2, checked”.',
          '**Screen readers:** every control is named, and the checks at the bottom are read out when they change.',
          '**High contrast:** in a Windows contrast theme the pattern keeps its own colours, so it still shows, and focus is outlined in your highlight colour.',
          '**Less motion:** if your device is set to reduce motion, the animations are turned off.',
          '**Zoom:** the page reflows when zoomed in, and on narrow screens the settings move to a sheet.',
        ],
      },
      { p: 'See [[shortcuts|keyboard shortcuts]] for the keys, and [[phone|phones and tablets]] for touch screens.' },
    ],
  },
  {
    id: 'phone',
    title: 'On a phone or tablet',
    summary: 'Tapping, swiping and where things are',
    keywords: ['mobile', 'phone', 'tablet', 'touch', 'ipad', 'brush'],
    body: [
      {
        list: [
          'Tap a box to set or clear it; swipe to move around the pattern.',
          'Tap the **brush** in the toolbar to drag-paint instead of scrolling; tap it again to scroll.',
          'On phones, the bar at the bottom has **Draft**, **3D cloth**, **Tools** and **File** (save, load, export, print and help).',
          'The **Pattern settings** bar opens the settings in a sheet.',
        ],
      },
    ],
  },
  {
    id: 'glossary',
    title: 'Glossary',
    summary: 'Weaving words, explained',
    keywords: ['words', 'terms', 'definitions', 'meaning', 'vocabulary'],
    body: [
      {
        terms: [
          ['Block', 'A group of ends (or picks) that weave together as a unit, for pattern weaves.'],
          ['Dobby', 'A loom that lifts shafts from a pattern (a lift plan) rather than tied treadles.'],
          ['Draft', 'The plan of a cloth: threading, tie-up, treadling and drawdown.'],
          ['Drawdown', 'The picture of the cloth worked out from the draft.'],
          ['End', 'One warp thread.'],
          ['Float', 'A thread passing over several others without interlacing.'],
          ['Heddle', 'The eye on a shaft that an end passes through.'],
          ['Lift plan', 'The shafts lifted for each pick, for dobby and table looms.'],
          ['Pick', 'One pass of the weft.'],
          ['Profile draft', 'A draft in blocks, turned into a full draft for a block weave.'],
          ['Selvedge', 'The edge of the cloth, where the weft turns.'],
          ['Sett', 'How closely the warp is spaced: ends per cm or inch.'],
          ['Shaft', 'A frame holding heddles; lifting it raises the ends threaded through it.'],
          ['Shed', 'The opening between raised and lowered ends that the weft passes through.'],
          ['Tabby', 'Plain weave: over one, under one.'],
          ['Tie-up', 'Which shafts each treadle lifts.'],
          ['Treadle', 'A pedal that lifts the shafts tied to it.'],
          ['Twill', 'A weave whose interlacings step along, making diagonal lines.'],
          ['Warp', 'The threads held lengthwise on the loom.'],
          ['Weft', 'The thread woven across the warp.'],
          ['WIF', 'Weaving Information File: a standard draft format for weaving software and looms.'],
        ],
      },
    ],
  },
]
