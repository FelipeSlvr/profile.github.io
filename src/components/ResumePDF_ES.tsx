import React from "react";
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Link,
} from "@react-pdf/renderer";

const styles = StyleSheet.create({
  page: {
    paddingTop: 28,
    paddingBottom: 28,
    paddingHorizontal: 32,
    fontSize: 10,
    color: "#111827",
  },
  header: { marginBottom: 8 },
  name: { fontSize: 18, fontWeight: 700 },
  title: { fontSize: 11, marginTop: 2 },
  row: { flexDirection: "row", justifyContent: "space-between", gap: 8 },
  section: { marginTop: 10 },
  sectionTitle: { fontSize: 11, fontWeight: 700, marginBottom: 4, borderBottomWidth: 1, borderBottomColor: "#e5e7eb", paddingBottom: 2 },
  bullet: { flexDirection: "row", marginBottom: 2 },
  bulletDot: { width: 8 },
  bulletText: { flex: 1 },
  small: { color: "#374151" },
  tagRow: { flexDirection: "row", flexWrap: "wrap", gap: 4, marginTop: 4 },
  tag: { borderWidth: 1, borderColor: "#d1d5db", paddingHorizontal: 4, paddingVertical: 2, borderRadius: 3, marginRight: 4, marginBottom: 4 },
  contact: { marginTop: 4 },
  contactLine: { marginTop: 2 },
  link: { color: "#1d4ed8", textDecoration: "none" },
});

export const ResumePDF_ES: React.FC<{ updated?: string }> = ({ updated = "Nov 2025" }) => (
  <Document title="Felipe Silveira - Currículum" author="Felipe Silveira" subject="Currículum Desarrollador Full-Stack" language="es">
    <Page size="A4" style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.name}>Felipe Silveira</Text>
        <Text style={styles.title}>Desarrollador Full-Stack • Orientado a Datos</Text>
        <View style={styles.contact}>
          <Text style={[styles.small, styles.contactLine]}>Email: <Link src="mailto:felipeslvr@icloud.com" style={styles.link}>felipeslvr@icloud.com</Link></Text>
          <Text style={[styles.small, styles.contactLine]}>GitHub: <Link src="https://github.com/FelipeSlvr" style={styles.link}>github.com/FelipeSlvr</Link></Text>
          <Text style={[styles.small, styles.contactLine]}>LinkedIn: <Link src="https://br.linkedin.com/in/felipe-silveira-b9526b1b9" style={styles.link}>linkedin.com/in/felipe-silveira-b9526b1b9</Link></Text>
          <Text style={[styles.small, styles.contactLine]}>Portfolio: <Link src="https://felipeslvr.github.io/Curriculum/" style={styles.link}>felipeslvr.github.io/Curriculum</Link></Text>
        </View>
      </View>

      {/* Resumen */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Resumen</Text>
        <Text>
          Desarrollador Full-Stack con más de 3 años de experiencia entregando aplicaciones confiables en React + TypeScript y funcionalidades orientadas por datos. Trabajo de extremo a extremo: integración de APIs, interfaces limpias, código mantenible y enfoque en impacto real.
        </Text>
      </View>

      {/* Habilidades */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Habilidades</Text>
        <View style={styles.tagRow}>
          {["React","TypeScript","Node.js","Express","SQL","Power BI","Google Cloud APIs","n8n","Git","APIs REST","UI/UX","Agile","Inglés C1","Español B1"].map(t => (
            <Text key={t} style={styles.tag}>{t}</Text>
          ))}
        </View>
      </View>

      {/* Experiencia */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Experiencia</Text>
        <View>
          <View style={styles.row}>
            <Text style={{ fontWeight: 700 }}>Desarrollador Analista — Estaq Ltda.</Text>
            <Text style={styles.small}>2022 – Presente</Text>
          </View>
          <View style={{ marginTop: 4 }}>
            {[
              "Desarrollador principal del ERP de la empresa, entregando nuevos módulos en React + TypeScript para todas las áreas de negocio.",
              "Diseño y mantenimiento de APIs REST en Node.js / Express utilizadas en las operaciones diarias de múltiples departamentos.",
              "Construcción de automatizaciones de procesos (n8n, Google Cloud APIs) para Ingeniería, Operaciones, RRHH y Finanzas.",
              "Responsable de los dashboards en Power BI que dan visibilidad en tiempo real de costos, KPIs y datos del equipo.",
            ].map((b, i) => (
              <View key={i} style={styles.bullet}>
                <Text style={styles.bulletDot}>•</Text>
                <Text style={styles.bulletText}>{b}</Text>
              </View>
            ))}
          </View>
        </View>
        <View style={{ marginTop: 6 }}>
          <View style={styles.row}>
            <Text style={{ fontWeight: 700 }}>Desarrollador Junior — Estaq Ltda.</Text>
            <Text style={styles.small}>2020 – 2022</Text>
          </View>
          <View style={{ marginTop: 4 }}>
            {[
              "Personalicé y amplié el sistema ERP heredado para adaptarlo a los requerimientos cambiantes del negocio.",
              "Mejoré y mantuve APIs REST internas, aumentando la fiabilidad y reduciendo errores de respuesta.",
              "Diagnostiqué y resolví errores en toda la base de código, asumiendo progresivamente issues más complejas.",
            ].map((b, i) => (
              <View key={i} style={styles.bullet}>
                <Text style={styles.bulletDot}>•</Text>
                <Text style={styles.bulletText}>{b}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>

      {/* Educación */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Educación</Text>
        <View>
          <View style={styles.row}>
            <Text>Tecnólogo en Gestión de TI — UNINTER</Text>
            <Text style={styles.small}>2020 – 2022 · Graduado</Text>
          </View>
          <Text>Énfasis en gobernanza de TI, fundamentos de desarrollo y operaciones de sistemas.</Text>
        </View>
        <View style={{ marginTop: 6 }}>
          <View style={styles.row}>
            <Text>Posgrado en Ciencia de Datos — Universidad La Salle</Text>
            <Text style={styles.small}>Inicio 2026/1</Text>
          </View>
          <Text>Planificado: estadística, machine learning, ingeniería de datos y visualización.</Text>
        </View>
      </View>

      <View style={{ marginTop: 10 }}>
        <Text style={styles.small}>Actualizado: {updated}</Text>
      </View>
    </Page>
  </Document>
);

export default ResumePDF_ES;
