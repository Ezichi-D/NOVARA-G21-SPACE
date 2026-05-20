function DataTable() {
  return (
    <section>
      <h2>Planetary Data</h2>

      <table border="1" width="100%">
        <thead>
          <tr>
            <th>Planet</th>
            <th>Distance</th>
            <th>Size</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Earth</td>
            <td>149.6M km</td>
            <td>12,742 km</td>
          </tr>
        </tbody>
      </table>
    </section>
  );
}

export default DataTable;