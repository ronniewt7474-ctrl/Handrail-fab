import React, { useState } from "react";
import { View, Text, TextInput, ScrollView, StyleSheet, Button } from "react-native";

export default function App() {

  const [rise, setRise] = useState("");
  const [run, setRun] = useState("");
  const [opening, setOpening] = useState("");
  const [picketSpacing, setPicketSpacing] = useState("");
  const [result, setResult] = useState("");

  const calculateStair = () => {
    const r = parseFloat(rise);
    const n = parseFloat(run);

    if (!r || !n) return;

    const angle = Math.atan(r / n) * (180 / Math.PI);
    const length = Math.sqrt(r*r + n*n);

    setResult(
      "Stair Angle: " + angle.toFixed(2) + "°\n" +
      "Rail Length: " + length.toFixed(2) + "\""
    );
  };

  const calculatePickets = () => {
    const o = parseFloat(opening);
    const s = parseFloat(picketSpacing);

    if (!o || !s) return;

    const count = Math.floor(o / s);
    const remainder = o - (count * s);
    const endSpace = remainder / 2;

    setResult(
      "Pickets: " + count + "\n" +
      "End spacing: " + endSpace.toFixed(2) + "\""
    );
  };

  return (
    <ScrollView style={styles.container}>

      <Text style={styles.title}>Fabricator Layout Toolbox</Text>

      <Text style={styles.section}>Stair / Handrail</Text>

      <TextInput
        style={styles.input}
        placeholder="Rise (inches)"
        keyboardType="numeric"
        value={rise}
        onChangeText={setRise}
      />

      <TextInput
        style={styles.input}
        placeholder="Run (inches)"
        keyboardType="numeric"
        value={run}
        onChangeText={setRun}
      />

      <Button title="Calculate Stair" onPress={calculateStair} />

      <Text style={styles.section}>Picket Layout</Text>

      <TextInput
        style={styles.input}
        placeholder="Opening length"
        keyboardType="numeric"
        value={opening}
        onChangeText={setOpening}
      />

      <TextInput
        style={styles.input}
        placeholder="Picket spacing (center)"
        keyboardType="numeric"
        value={picketSpacing}
        onChangeText={setPicketSpacing}
      />

      <Button title="Calculate Pickets" onPress={calculatePickets} />

      <Text style={styles.result}>{result}</Text>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    marginTop: 40
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20
  },
  section: {
    fontSize: 18,
    marginTop: 20,
    marginBottom: 10
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 10
  },
  result: {
    marginTop: 30,
    fontSize: 18
  }
});
