
import React, { useState, useEffect } from "react";

type Entry = {
  id: string;
  type: string;
  name: string;
  amount: number;
  date: string;
  warehouse: string;
  note: string;
};

const modules = [
  ["🏠", "Нүүр хуудас"],
  ["💰", "Орлого"],
  ["💸", "Зарлага"],
  ["🏦", "Касс, банк"],
  ["📦", "Агуулах"],
  ["🔄", "Шилжүүлэг"],
  ["🛒", "Худалдан авалт"],
  ["🏭", "Үйлдвэрлэл"],
  ["📋", "Жор, технологи"],
  ["🧮", "Өртөг тооцоо"],
  ["🍱", "Бэлэн бүтээгдэхүүн"],
  ["❄️", "Хөргүүр"],
  ["🗑️", "Хорогдол"],
  ["👥", "Ажилчид"],
  ["📊", "Тайлан"],
  ["⚙️", "Тохиргоо"]
];

const money = (n: number) =>
  new Intl.NumberFormat("mn-MN").format(n) + " ₮";

export default function App() {
  const [active, setActive] = useState("Нүүр хуудас");
  const [menu, setMenu] = useState(false);
  const [english, setEnglish] = useState(false);

  const [entries, setEntries] = useState<Entry[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("mybusiness_data") || "[]");
    } catch {
      return [];
    }
  });

  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [warehouse, setWarehouse] = useState("Үндсэн агуулах");
  const [note, setNote] = useState("");
  const [date, setDate] = useState(
    new Date().toISOString().slice(0, 10)
  );

  useEffect(() => {
    localStorage.setItem("mybusiness_data", JSON.stringify(entries));
  }, [entries]);

  const income = entries
    .filter(e => e.type === "Орлого")
    .reduce((s, e) => s + e.amount, 0);

  const expense = entries
    .filter(e => e.type === "Зарлага")
    .reduce((s, e) => s + e.amount, 0);

  const profit = income - expense;

  const isInventory = [
    "Агуулах", "Хөргүүр", "Хорогдол",
    "Худалдан авалт", "Үйлдвэрлэл",
    "Бэлэн бүтээгдэхүүн", "Шилжүүлэг"
  ].includes(active);

  function addEntry() {
    if (!name.trim() || !amount || Number(amount) <= 0) {
      alert("Нэр болон зөв дүн оруулна уу.");
      return;
    }

    const type =
      active === "Орлого" ? "Орлого" :
      active === "Зарлага" ? "Зарлага" :
      active;

    setEntries(prev => [{
      id: Date.now().toString(),
      type,
      name: name.trim(),
      amount: Number(amount),
      date,
      warehouse,
      note
    }, ...prev]);

    setName("");
    setAmount("");
    setNote("");
    alert("Амжилттай хадгаллаа.");
  }

  function removeEntry(id: string) {
    if (confirm("Энэ мэдээллийг устгах уу?")) {
      setEntries(prev => prev.filter(e => e.id !== id));
    }
  }

  function exportData() {
    const blob = new Blob(
      [JSON.stringify(entries, null, 2)],
      { type: "application/json" }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "mybusiness-backup.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  const filtered = entries.filter(e =>
    active === "Нүүр хуудас" ||
    active === "Тайлан" ||
    active === "Касс, банк" ||
    active === "Тохиргоо" ||
    e.type === active
  );

  const title = (mn: string, en: string) =>
    english ? en : mn;

  return (
    <div className="app">
      <style>{`
        * { box-sizing: border-box; }
        body {
          margin: 0;
          font-family: Arial, sans-serif;
          background: #f1f4f8;
          color: #172b43;
        }
        button, input, select, textarea {
          font: inherit;
        }
        button { cursor: pointer; }
        .header {
          background: #172d48;
          color: white;
          padding: 22px 18px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          position: sticky;
          top: 0;
          z-index: 5;
        }
        .brand { font-size: 23px; font-weight: 800; }
        .sub { font-size: 11px; color: #b7c8d9; margin-top: 6px; }
        .menuBtn {
          background: #29445f;
          border: 1px solid #56708b;
          color: white;
          padding: 12px 16px;
          border-radius: 12px;
          font-size: 22px;
        }
        .layout { display: flex; min-height: 90vh; }
        .sidebar {
          width: 245px;
          background: white;
          padding: 15px 10px;
          flex-shrink: 0;
        }
        .nav {
          width: 100%;
          border: 0;
          background: white;
          color: #596a7c;
          padding: 14px 12px;
          text-align: left;
          border-radius: 10px;
          margin-bottom: 5px;
          font-size: 14px;
        }
        .nav.active {
          background: #e3f4ec;
          color: #16865f;
          font-weight: bold;
        }
        .main { flex: 1; padding: 22px; min-width: 0; }
        .topline {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          flex-wrap: wrap;
          margin-bottom: 20px;
        }
        h2 { margin: 0 0 7px; font-size: 23px; }
        .muted { color: #8995a3; font-size: 13px; }
        .badge {
          background: white;
          padding: 13px 17px;
          border-radius: 12px;
          border: 1px solid #e5e9ef;
          font-size: 13px;
        }
        .cards {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 14px;
          margin-bottom: 20px;
        }
        .card {
          background: white;
          border: 1px solid #e8edf2;
          border-radius: 18px;
          padding: 20px;
          box-shadow: 0 3px 12px #142d4808;
        }
        .cardLabel { color: #84909e; font-size: 14px; }
        .value {
          font-size: 23px;
          font-weight: 800;
          margin-top: 20px;
          overflow-wrap: anywhere;
        }
        .green { color: #188761; }
        .red { color: #d16c61; }
        .blue { color: #203b58; }
        .form {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 13px;
          margin-top: 15px;
        }
        .field { display: flex; flex-direction: column; gap: 7px; }
        .field.full { grid-column: 1 / -1; }
        label { font-size: 13px; color: #607185; }
        input, select, textarea {
          width: 100%;
          padding: 13px;
          border: 1px solid #dfe5eb;
          background: #fbfcfe;
          border-radius: 10px;
          outline: none;
          color: #20364d;
        }
        input:focus, select:focus, textarea:focus {
          border-color: #239a75;
        }
        .primary {
          border: 0;
          border-radius: 10px;
          background: #198866;
          color: white;
          padding: 14px;
          font-weight: bold;
          grid-column: 1 / -1;
        }
        .tableWrap { overflow-x: auto; margin-top: 15px; }
        table { width: 100%; border-collapse: collapse; min-width: 480px; }
        th, td {
          padding: 13px 9px;
          text-align: left;
          border-bottom: 1px solid #edf0f3;
          font-size: 13px;
        }
        th { color: #84909e; }
        .delete {
          color: #d16c61;
          background: #fff1ef;
          border: 0;
          padding: 7px 9px;
          border-radius: 7px;
        }
        .empty {
          padding: 30px 10px;
          text-align: center;
          color: #9aa5b1;
        }
        .actions {
          display: flex;
          gap: 9px;
          flex-wrap: wrap;
          margin-top: 15px;
        }
        .secondary {
          border: 1px solid #dfe5eb;
          background: white;
          color: #40566d;
          padding: 11px 14px;
          border-radius: 9px;
        }
        .bottom {
          display: none;
          position: sticky;
          bottom: 0;
          background: white;
          padding: 10px;
          justify-content: space-around;
          border-top: 1px solid #e5e9ef;
        }
        @media(max-width: 700px) {
          .layout { display: block; }
          .sidebar {
            display: ${menu ? "block" : "none"};
            width: 100%;
            position: absolute;
            z-index: 4;
            box-shadow: 0 8px 20px #0002;
          }
          .main { padding: 17px 13px; }
          .cards { gap: 10px; }
          .card { padding: 15px; }
          .value { font-size: 19px; }
          .bottom { display: flex; }
        }
        @media(max-width: 380px) {
          .cards { grid-template-columns: 1fr; }
          .form { grid-template-columns: 1fr; }
          .field.full, .primary { grid-column: 1; }
        }
      `}</style>

      <header className="header">
        <div>
          <div className="brand">MY BUSINESS</div>
          <div className="sub">FINANCE & MANAGEMENT SYSTEM</div>
        </div>
        <button className="menuBtn" onClick={() => setMenu(!menu)}>
          ☰
        </button>
      </header>

      <div className="layout">
        {menu && (
          <aside className="sidebar">
            <div className="muted" style={{padding: 12}}>
              ҮНДСЭН ЦЭС
            </div>
            {modules.map(([icon, label]) => (
              <button
                key={label}
                className={"nav " + (active === label ? "active" : "")}
                onClick={() => {
                  setActive(label);
                  setMenu(false);
                }}
              >
                {icon}　{english ? ({
                  "Нүүр хуудас":"Dashboard",
                  "Орлого":"Income",
                  "Зарлага":"Expenses",
                  "Агуулах":"Inventory",
                  "Шилжүүлэг":"Transfers",
                  "Худалдан авалт":"Purchases",
                  "Үйлдвэрлэл":"Production",
                  "Тайлан":"Reports",
                  "Тохиргоо":"Settings"
                } as Record<string,string>)[label] || label : label}
              </button>
            ))}
          </aside>
        )}

        <main className="main">
          <div className="topline">
            <div>
              <h2>{title(active, active)}</h2>
              <div className="muted">
                Бизнесийн үйл ажиллагааны хяналт
              </div>
            </div>
            <div className="badge">🇲🇳 MNT · FIFO</div>
          </div>

          {active === "Нүүр хуудас" && (
            <>
              <div className="cards">
                <div className="card">
                  <div className="cardLabel">Нийт орлого 💰</div>
                  <div className="value green">{money(income)}</div>
                </div>
                <div className="card">
                  <div className="cardLabel">Нийт зарлага 💸</div>
                  <div className="value red">{money(expense)}</div>
                </div>
                <div className="card">
                  <div className="cardLabel">Цэвэр ашиг 📈</div>
                  <div className="value green">{money(profit)}</div>
                </div>
                <div className="card">
                  <div className="cardLabel">Бүртгэлийн тоо 📦</div>
                  <div className="value blue">{entries.length}</div>
                </div>
              </div>

              <section className="card">
                <h3>📊 Санхүүгийн тойм</h3>
                <p className="muted">Бүртгэгдсэн мэдээлэлд үндэслэв.</p>
                <div style={{
                  display:"flex", alignItems:"end",
                  gap:20, height:130, padding:"15px 10px"
                }}>
                  {[
                    {label:"Орлого",v:income,c:"#239a75"},
                    {label:"Зарлага",v:expense,c:"#d47769"}
                  ].map(x => (
                    <div key={x.label} style={{
                      flex:1, textAlign:"center"
                    }}>
                      <div style={{
                        height: Math.max(
                          5,
                          (x.v / Math.max(income,expense,1))*85
                        ),
                        background:x.c,
                        borderRadius:"8px 8px 0 0"
                      }}/>
                      <small>{x.label}</small>
                    </div>
                  ))}
                </div>
              </section>
            </>
          )}

          {active === "Тохиргоо" && (
            <section className="card">
              <h3>⚙️ Системийн тохиргоо</h3>
              <p className="muted">Үндсэн тохиргоо</p>
              <div className="actions">
                <button className="secondary" onClick={() => setEnglish(!english)}>
                  🌐 {english ? "Монгол хэл" : "English"}
                </button>
                <button className="secondary" onClick={exportData}>
                  💾 Өгөгдөл нөөцлөх
                </button>
              </div>
              <p>Валют: MNT</p>
              <p>Өртөг тооцох: FIFO</p>
              <p>Үндсэн агуулах: Үндсэн агуулах</p>
              <p>Хоёр дахь агуулах: Үйлдвэрлэлийн агуулах</p>
              <p>Хадгалалт: Энэ төхөөрөмжийн браузер</p>
              <p className="muted">
                Серверийн синхрончлол одоогоор холбогдоогүй.
              </p>
            </section>
          )}

          {active === "Тайлан" && (
            <section className="card">
              <h3>📊 Санхүүгийн тайлан</h3>
              <p>Орлого: <b className="green">{money(income)}</b></p>
              <p>Зарлага: <b className="red">{money(expense)}</b></p>
              <p>Ашиг: <b>{money(profit)}</b></p>
              <p>Нийт бүртгэл: {entries.length}</p>
              <button className="secondary" onClick={exportData}>
                Нөөц файл татах
              </button>
            </section>
          )}

          {active !== "Нүүр хуудас" &&
           active !== "Тохиргоо" &&
           active !== "Тайлан" && (
            <>
              <section className="card">
                <h3>➕ {active} бүртгэх</h3>
                <div className="form">
                  <div className="field full">
                    <label>Бараа / Гүйлгээний нэр</label>
                    <input
                      value={name}
                      onChange={e => setName(e.target.value)}
                      placeholder="Нэр оруулна уу"
                    />
                  </div>

                  <div className="field">
                    <label>
                      {isInventory ? "Тоо хэмжээ / Дүн" : "Мөнгөн дүн (₮)"}
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={amount}
                      onChange={e => setAmount(e.target.value)}
                      placeholder="0"
                    />
                  </div>

                  <div className="field">
                    <label>Огноо</label>
                    <input
                      type="date"
                      value={date}
                      onChange={e => setDate(e.target.value)}
                    />
                  </div>

                  <div className="field full">
                    <label>Агуулах</label>
                    <select
                      value={warehouse}
                      onChange={e => setWarehouse(e.target.value)}
                    >
                      <option>Үндсэн агуулах</option>
                      <option>Үйлдвэрлэлийн агуулах</option>
                    </select>
                  </div>

                  <div className="field full">
                    <label>Тайлбар</label>
                    <textarea
                      value={note}
                      onChange={e => setNote(e.target.value)}
                      placeholder="Нэмэлт тайлбар..."
                    />
                  </div>

                  <button className="primary" onClick={addEntry}>
                    ＋ Бүртгэл хадгалах
                  </button>
                </div>
              </section>

              <section className="card" style={{marginTop:15}}>
                <h3>📋 Бүртгэлийн жагсаалт</h3>
                <div className="tableWrap">
                  <table>
                    <thead>
                      <tr>
                        <th>Огноо</th>
                        <th>Нэр</th>
                        <th>Дүн</th>
                        <th>Агуулах</th>
                        <th>Устгах</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map(e => (
                        <tr key={e.id}>
                          <td>{e.date}</td>
                          <td>
                            <b>{e.name}</b>
                            <div className="muted">{e.note}</div>
                          </td>
                          <td>{money(e.amount)}</td>
                          <td>{e.warehouse}</td>
                          <td>
                            <button
                              className="delete"
                              onClick={() => removeEntry(e.id)}
                            >
                              ✕
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {filtered.length === 0 && (
                    <div className="empty">
                      Одоогоор бүртгэл алга байна.
                    </div>
                  )}
                </div>
              </section>
            </>
          )}

          <div className="muted" style={{textAlign:"center",padding:25}}>
            MY BUSINESS © 2026 · MNT · FIFO
          </div>
        </main>
      </div>

      <div className="bottom">
        <button className="secondary" onClick={() => setActive("Нүүр хуудас")}>🏠</button>
        <button className="secondary" onClick={() => setActive("Орлого")}>💰</button>
        <button className="secondary" onClick={() => setActive("Агуулах")}>📦</button>
        <button className="secondary" onClick={() => setActive("Тайлан")}>📊</button>
      </div>
    </div>
  );
}
