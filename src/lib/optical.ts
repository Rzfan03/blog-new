// Left side bearings (em) of Atkinson Hyperlegible Bold, measured at 200px.
// Used to pull the visible first glyph back to the content column edge.
const AA_SAFETY_EM = 0.003;
const BEARING_GROUPS: [number, string][] = [
	[0.0008, 'vw'],
	[0.0015, 'x'],
	[0.0017, 'y'],
	[0.005, 'f'],
	[0.0058, 'A'],
	[0.0064, 'J'],
	[0.011, 'VWX'],
	[0.0126, 'TYt'],
	[0.015, '7'],
	[0.0188, 'a'],
	[0.0226, '4'],
	[0.0228, 's'],
	[0.0237, 'cegiopq'],
	[0.0238, 'd'],
	[0.0259, 'S'],
	[0.03, 'z'],
	[0.0317, 'Z'],
	[0.0337, '2'],
	[0.0339, '3'],
	[0.035, 'CGOQ('],
	[0.0365, ')'],
	[0.0377, '9'],
	[0.0378, '8'],
	[0.0403, '"'],
	[0.0404, "'"],
	[0.0408, 'U'],
	[0.0409, ',-;'],
	[0.041, '“”.:'],
	[0.0417, '?'],
	[0.0427, '5'],
	[0.0437, 'BDEFHJKLMNPR!'],
	[0.045, '0'],
	[0.0467, '1'],
	[0.05, 'bhklmnpr'],
	[0.0509, '6'],
	[0.0567, 'I'],
];

const BEARINGS = new Map<string, number>();
for (const [bearing, chars] of BEARING_GROUPS) {
	for (const char of chars) BEARINGS.set(char, bearing);
}

// Keep the ink edge slightly inside the content edge so antialiasing never
// spills into the pixel column to the left of the title.
export function opticalTitleStyle(title: string) {
	const first = Array.from(title.trim())[0];
	const bearing = first ? BEARINGS.get(first) : undefined;
	if (bearing === undefined) return undefined;
	const inset = Math.max(bearing - AA_SAFETY_EM, 0);
	return inset === 0 ? undefined : `margin-left: -${inset.toFixed(4)}em`;
}
