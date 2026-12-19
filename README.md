# @expo/ui on web: a long Checkbox or Switch label never wraps

On web, `@expo/ui`'s `Checkbox` and `Switch` keep their label on one line. In a container narrower than the label, the label runs past the container's edge.

Versions: `expo` 59.0.5, `@expo/ui` 59.0.4, `react-native` 0.89.1, `react-native-web` 0.22.0, `react` 19.3.0. Chrome on Linux.

## Steps

1. `npm install`
2. `npx expo start --web`
3. Look at the first column with a border. It is 320 px wide and holds a `Checkbox` and a `Switch` with a long label, then a `Checkbox` and a `Switch` with a short label. Each is in a `Host` with `matchContents={{ vertical: true }}` and `alignSelf: 'stretch'`.
4. Look at the second column. It holds a long-label `Checkbox` in a `Host` with `matchContents`, and a `Row` with a flexible `Spacer` and a `Switch`, as in expo/expo#52578.

## Expected

The long labels wrap onto more lines inside the column, as a `<label>` beside an `<input type="checkbox">` does in plain HTML.

## Actual

The long labels stay on one line and run out of the column. In an 800 × 600 viewport, each column's content ends at x = 547. Both long `Checkbox` labels end at x = 750. The `Switch` label ends at x = 722, and the switch's track at x = 768.

![Before](before.png)

## Cause

`src/universal/Checkbox/index.tsx` and `src/universal/Switch/index.tsx` render the label as a react-native-web `Text` inside a `View` with `display: 'inline-flex'` and `flexDirection: 'row'`. react-native-web's `Text` sets `flexShrink: 0`, and the `text` style of both components does not override it. So the label's flex item never shrinks below its one-line width and cannot wrap.

## Fix

Add `flexShrink: 1` to the `text` style of both components. `installed-package.patch` applies it to the compiled files in `node_modules/@expo/ui/build` (`patch -p1 < installed-package.patch`). Metro loads those files: the same change applied to `src/` alone changed nothing on the page.

With the fix, the long labels wrap to two lines inside their columns. The `Checkbox` labels end at x = 547, the `Switch` label at x = 501, and the track at x = 547, still 36 px wide. The short labels and the `Row` keep the same position and size. A click on the second line of the long `Checkbox` label, and on the long `Switch` label, toggles each control.

![After](after.png)
