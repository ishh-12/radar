const SETTINGS = [
  { label: "Scan Range", value: "4.0m" },
  { label: "Alert Threshold", value: "1.5m" },
  { label: "Sweep Speed", value: "Medium" },
  { label: "Risk Sensitivity", value: "High" },
  { label: "Notifications", value: "On" },
];

export default function Settings() {
  return (
    <main className="page">
      <header className="pageHeader">
        <div>
          <p className="eyebrow">Settings</p>
          <h1>System Controls</h1>
        </div>
      </header>
      <section className="tablePanel">
        <table>
          <tbody>
            {SETTINGS.map((setting) => (
              <tr key={setting.label}>
                <th>{setting.label}</th>
                <td>{setting.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  );
}
