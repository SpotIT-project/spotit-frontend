export default function Home() {
  return (
    <div style={{ padding: 20 }}>
      <h1>SpotIt Feed</h1>

      <div style={{ marginTop: 20 }}>
        <div style={{ border: "1px solid #ccc", padding: 10, marginBottom: 10 }}>
          <h3>Road damage on Main Street</h3>
          <p>Category: Infrastructure</p>
        </div>

        <div style={{ border: "1px solid #ccc", padding: 10 }}>
          <h3>Broken street light</h3>
          <p>Category: Lighting</p>
        </div>
      </div>
    </div>
  );
}