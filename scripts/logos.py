"""Markup helpers for the partner and press logos (single-colour SVGs drawn through CSS masks)."""
LOGOS = {
    # name: (label, aspect ratio of the SVG viewBox, optically balanced height in px)
    'bathu': ('Bathu', 0.5875, 76),
    'primestars': ('Primestars', 8.281, 28),
    'ster-kinekor': ('Ster-Kinekor', 3.5125, 42),
    'nu-metro': ('Nu Metro', 4.669, 37),
    'mtn': ('MTN', 2.0, 56),
    'coca-cola': ('Coca-Cola', 3.1875, 44),
    'sabc': ('SABC', 2.375, 50),
    'african-reporter': ('African Reporter', 3.244, 44),
    'timeslive': ('TimesLIVE', 5.1875, 35),
}

def logo(name):
    label, ar, h = LOGOS[name]
    url = f'/images/logos/{name}.svg'
    return (f'<span class="logo" role="img" aria-label="{label}" '
            f'style="--ar:{ar};--h:{h}px;-webkit-mask-image:url({url});mask-image:url({url})"></span>')
