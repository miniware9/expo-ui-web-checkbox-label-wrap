import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Checkbox, Column, Host, Row, Spacer, Switch, Text as UIText } from '@expo/ui';

const LABEL = 'Also delete the two drafts that no other list holds: 2 nodes and 1 connection';

export default function App() {
  const [checked, setChecked] = useState(false);
  const [on, setOn] = useState(false);
  return (
    <View style={styles.page}>
      <View testID="column" style={styles.column}>
        <Text>A 320-pixel column with a border:</Text>
        <Host matchContents={{ vertical: true }} style={styles.host}>
          <Checkbox testID="checkbox" label={LABEL} value={checked} onValueChange={setChecked} />
        </Host>
        <Host matchContents={{ vertical: true }} style={styles.host}>
          <Switch testID="switch" label={LABEL} value={on} onValueChange={setOn} />
        </Host>
        <Host matchContents={{ vertical: true }} style={styles.host}>
          <Checkbox testID="short-checkbox" label="Short label" value={checked} onValueChange={setChecked} />
        </Host>
        <Host matchContents={{ vertical: true }} style={styles.host}>
          <Switch testID="short-switch" label="Short label" value={on} onValueChange={setOn} />
        </Host>
      </View>
      <View testID="column2" style={styles.column}>
        <Text>Host with matchContents horizontal:</Text>
        <Host testID="fit-host" matchContents>
          <Checkbox testID="fit-checkbox" label={LABEL} value={checked} onValueChange={setChecked} />
        </Host>
        <Text>Row, Spacer and Switch, as in expo/expo#52578:</Text>
        <Host matchContents={{ vertical: true }} style={styles.host}>
          <Row testID="row">
            <Column>
              <UIText>Left</UIText>
            </Column>
            <Spacer flexible />
            <Column>
              <Switch testID="row-switch" label="Label" value={on} onValueChange={setOn} />
            </Column>
          </Row>
        </Host>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16 },
  column: { width: 320, gap: 16, padding: 12, borderWidth: 1, borderColor: '#888' },
  host: { alignSelf: 'stretch' },
});
