import React from "react";
import { Document, Page, Text, View, StyleSheet, renderToBuffer } from "@react-pdf/renderer";

type InvoiceLine = {
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
};

type InvoiceData = {
  invoiceNumber: string;
  issuedAt: string;
  customerName: string;
  customerPhone: string;
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  lines: InvoiceLine[];
};

const styles = StyleSheet.create({
  page: { padding: 24, fontSize: 11, color: "#191313" },
  title: { fontSize: 20, marginBottom: 4 },
  muted: { color: "#5f5151", marginBottom: 2 },
  section: { marginTop: 14 },
  row: { display: "flex", flexDirection: "row", justifyContent: "space-between", marginBottom: 4 },
  head: { borderBottom: "1 solid #C8AD83", paddingBottom: 6, marginBottom: 6 },
});

function Cop(v: number) {
  return new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(v);
}

function InvoiceDocument({ data }: { data: InvoiceData }) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.head}>
          <Text style={styles.title}>VERSÉ - Comprobante comercial</Text>
          <Text style={styles.muted}>La esencia de tu presencia.</Text>
          <Text style={styles.muted}>Documento no equivalente a factura electronica DIAN.</Text>
        </View>

        <View style={styles.section}>
          <Text>Numero: {data.invoiceNumber}</Text>
          <Text>Fecha: {data.issuedAt}</Text>
          <Text>Cliente: {data.customerName}</Text>
          <Text>Telefono: {data.customerPhone}</Text>
        </View>

        <View style={styles.section}>
          {data.lines.map((line, index) => (
            <View key={`${line.description}-${index}`} style={styles.row}>
              <Text>{line.description} x{line.quantity}</Text>
              <Text>{Cop(line.total)}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <View style={styles.row}>
            <Text>Subtotal</Text>
            <Text>{Cop(data.subtotal)}</Text>
          </View>
          <View style={styles.row}>
            <Text>Descuento</Text>
            <Text>-{Cop(data.discount)}</Text>
          </View>
          <View style={styles.row}>
            <Text>Envio</Text>
            <Text>{Cop(data.shipping)}</Text>
          </View>
          <View style={styles.row}>
            <Text>Total</Text>
            <Text>{Cop(data.total)}</Text>
          </View>
        </View>
      </Page>
    </Document>
  );
}

export async function generateInvoicePdf(data: InvoiceData): Promise<Buffer> {
  return renderToBuffer(<InvoiceDocument data={data} />);
}
