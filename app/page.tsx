
"use client";

import { useState } from "react";

type Quotation = {
  id: number;
  supplier: string;
  item: string;
  quantity: number;
  rate: number;
};

export default function Home() {
  const [supplier, setSupplier] = useState("");
  const [item, setItem] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [rate, setRate] = useState("");
  const [quotes, setQuotes] = useState<Quotation[]>([
    { id: 1, supplier: "Forest Walk", item: "Full Size Batten", quantity: 100, rate: 2200 },
    { id: 2, supplier: "Janta", item: "Full Size Batten", quantity: 100, rate: 2220 }
  ]);

  const addQuote = () => {
    if (!supplier || !item || !quantity || !rate) {
      alert("Please fill all fields");
      return;
    }

    setQuotes([
      ...quotes,
      {
        id: Date.now(),
        supplier,
        item,
        quantity: Number(quantity),
        rate: Number(rate)
      }
    ]);

    setSupplier("");
    setItem("");
    setQuantity("1");
    setRate("");
  };

  const totals = Object.entries(
    quotes.reduce((acc, q) => {
      acc[q.supplier] = (acc[q.supplier] || 0) + q.quantity * q.rate;
      return acc;
    }, {} as Record<string, number>)
  ).sort((a, b) => a[1] - b[1]);

  const money = (value: number) =>
    "₹" + value.toLocaleString("en-IN", { maximumFractionDigits: 2 });

  const card = {
    background: "#ffffff",
    padding: "22px",
    borderRadius: "12px",
    border: "1px solid #e5e7eb"
  };

  const field = {
    padding: "12px",
    border: "1px solid #d1d5db",
    borderRadius: "7px",
    width: "100%",
    fontSize: "14px"
  };

  return (
    <main style={{
      minHeight: "100vh",
      background: "#f5f7fb",
      padding: "30px",
      fontFamily: "Arial, sans-serif",
      color: "#172033"
    }}>
      <div style={{ maxWidth: "1150px", margin: "auto" }}>
        <header style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "15px",
          marginBottom: "30px"
        }}>
          <div>
            <h1 style={{ fontSize: "28px", margin: 0 }}>
              Quotation Comparison
            </h1>
            <p style={{ color: "#64748b" }}>
              Great Value Realty | Purchase Department
            </p>
          </div>
          <span style={{
            background: "#dcfce7",
            color: "#166534",
            padding: "9px 15px",
            borderRadius: "20px",
            fontSize: "13px"
          }}>
            Procurement Dashboard
          </span>
        </header>

        <section style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
          gap: "16px",
          marginBottom: "25px"
        }}>
          <div style={card}>
            <p style={{ color: "#64748b" }}>Total Entries</p>
            <h2>{quotes.length}</h2>
          </div>
          <div style={card}>
            <p style={{ color: "#64748b" }}>Suppliers</p>
            <h2>{new Set(quotes.map(q => q.supplier)).size}</h2>
          </div>
          <div style={card}>
            <p style={{ color: "#64748b" }}>Lowest Supplier Total</p>
            <h2 style={{ color: "#15803d" }}>
              {totals.length ? money(totals[0][1]) : "₹0"}
            </h2>
          </div>
        </section>

        <section style={{ ...card, marginBottom: "25px" }}>
          <h2>Add Quotation Item</h2>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))",
            gap: "13px"
          }}>
            <input
              style={field}
              placeholder="Supplier Name"
              value={supplier}
              onChange={e => setSupplier(e.target.value)}
            />
            <input
              style={field}
              placeholder="Item Name"
              value={item}
              onChange={e => setItem(e.target.value)}
            />
            <input
              style={field}
              type="number"
              min="1"
              placeholder="Quantity"
              value={quantity}
              onChange={e => setQuantity(e.target.value)}
            />
            <input
              style={field}
              type="number"
              min="0"
              placeholder="Rate (₹)"
              value={rate}
              onChange={e => setRate(e.target.value)}
            />
          </div>

          <button
            onClick={addQuote}
            style={{
              background: "#166534",
              color: "white",
              padding: "12px 25px",
              border: 0,
              borderRadius: "7px",
              marginTop: "17px",
              cursor: "pointer"
            }}
          >
            + Add Quotation
          </button>
        </section>

        <section style={{ ...card, marginBottom: "25px" }}>
          <h2>Quotation Comparison</h2>
          <div style={{ overflowX: "auto" }}>
            <table style={{
              width: "100%",
              borderCollapse: "collapse",
              textAlign: "left"
            }}>
              <thead>
                <tr style={{ background: "#f1f5f9" }}>
                  {["Supplier", "Item", "Quantity", "Rate", "Total", "Action"].map(h => (
                    <th key={h} style={{ padding: "13px" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {quotes.map(q => (
                  <tr key={q.id}>
                    <td style={{ padding: "13px", borderBottom: "1px solid #eee" }}>{q.supplier}</td>
                    <td style={{ padding: "13px", borderBottom: "1px solid #eee" }}>{q.item}</td>
                    <td style={{ padding: "13px", borderBottom: "1px solid #eee" }}>{q.quantity}</td>
                    <td style={{ padding: "13px", borderBottom: "1px solid #eee" }}>{money(q.rate)}</td>
                    <td style={{ padding: "13px", borderBottom: "1px solid #eee" }}>{money(q.quantity * q.rate)}</td>
                    <td style={{ padding: "13px", borderBottom: "1px solid #eee" }}>
                      <button
                        onClick={() => setQuotes(quotes.filter(x => x.id !== q.id))}
                        style={{ color: "#dc2626", border: 0, background: "none", cursor: "pointer" }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section style={card}>
          <h2>Supplier Cost Summary</h2>
          {totals.map(([name, total], index) => (
            <div key={name} style={{
              display: "flex",
              justifyContent: "space-between",
              padding: "15px",
              borderBottom: "1px solid #eee",
              background: index === 0 ? "#f0fdf4" : "white"
            }}>
              <span>
                {name} {index === 0 ? "🏆 Lowest total" : ""}
              </span>
              <strong>{money(total)}</strong>
            </div>
          ))}
          {totals.length > 1 && (
            <p style={{ color: "#15803d", fontWeight: "bold", marginTop: "20px" }}>
              Potential saving compared with the highest supplier:{" "}
              {money(totals[totals.length - 1][1] - totals[0][1])}
            </p>
          )}
        </section>

        <p style={{ textAlign: "center", color: "#94a3b8", marginTop: "30px" }}>
          Great Value Realty | Quotation Management System
        </p>
      </div>
    </main>
  );
}
